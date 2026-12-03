using System.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;
using Microsoft.Extensions.Logging;
using tiendaweb_backend.Datos;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddOpenApi();

// swagger
builder.Services.AddSwaggerGen();

// DB
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Orígenes CORS, separados por coma. Si no hay ninguno, se usa el local.
var textoOrigenes = builder.Configuration["Cors:Origins"];
var origenes = string.IsNullOrWhiteSpace(textoOrigenes)
    ? new[] { "http://localhost:4200" }
    : textoOrigenes.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);

if (origenes.Length == 0)
{
    origenes = new[] { "http://localhost:4200" };
}

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular",
        policy =>
        {
            policy
                .WithOrigins(origenes)
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
});

var app = builder.Build();

// Crea las tablas. Si un arranque anterior se cortó, EnsureCreated no completa lo que falta.
using (var alcance = app.Services.CreateScope())
{
    try
    {
        var db = alcance.ServiceProvider.GetRequiredService<AppDbContext>();
        AsegurarTablas(db, app.Logger);
    }
    catch (Exception ex)
    {
        app.Logger.LogError(ex, "No se pudo preparar la base de datos.");
    }
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

//CORS
app.UseCors("AllowAngular");

app.UseAuthorization();

app.UseSwagger();
app.UseSwaggerUI();

app.MapControllers();

app.Run();

// EnsureCreated no hace nada si ya hay alguna tabla. Si faltan Notificacion o
// Subtarea y las tablas de la app están vacías, se borran y se crean de nuevo.
static void AsegurarTablas(AppDbContext db, ILogger logger)
{
    var creador = db.Database.GetService<IRelationalDatabaseCreator>();

    if (creador == null || !creador.Exists())
    {
        db.Database.EnsureCreated();
        return;
    }

    var tablas = TablasDeLaApp(db);
    if (tablas.Contains("Notificacion") && tablas.Contains("Subtarea"))
    {
        return;
    }

    if (tablas.Count > 0 && HayDatos(db, tablas))
    {
        logger.LogWarning("Faltan Notificacion o Subtarea, pero ya hay datos. No se recrea el esquema.");
        return;
    }

    // Literales a propósito: el nombre de tabla no se puede parametrizar.
    if (tablas.Contains("Notificacion")) db.Database.ExecuteSqlRaw("DROP TABLE [Notificacion]");
    if (tablas.Contains("Subtarea")) db.Database.ExecuteSqlRaw("DROP TABLE [Subtarea]");
    if (tablas.Contains("Tarea")) db.Database.ExecuteSqlRaw("DROP TABLE [Tarea]");
    if (tablas.Contains("Materia")) db.Database.ExecuteSqlRaw("DROP TABLE [Materia]");
    if (tablas.Contains("Usuario")) db.Database.ExecuteSqlRaw("DROP TABLE [Usuario]");

    logger.LogInformation("El esquema estaba incompleto y vacío. Se vuelven a crear las tablas.");
    db.Database.EnsureCreated();
}

static HashSet<string> TablasDeLaApp(AppDbContext db)
{
    var encontradas = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    var conexion = db.Database.GetDbConnection();
    var cerrar = conexion.State != ConnectionState.Open;
    if (cerrar)
    {
        conexion.Open();
    }

    try
    {
        using var comando = conexion.CreateCommand();
        comando.CommandText =
            "SELECT name FROM sys.tables WHERE name IN (N'Usuario', N'Materia', N'Tarea', N'Subtarea', N'Notificacion')";
        using var lector = comando.ExecuteReader();
        while (lector.Read())
        {
            encontradas.Add(lector.GetString(0));
        }
    }
    finally
    {
        if (cerrar)
        {
            conexion.Close();
        }
    }

    return encontradas;
}

static bool HayDatos(AppDbContext db, HashSet<string> tablas)
{
    var conexion = db.Database.GetDbConnection();
    var cerrar = conexion.State != ConnectionState.Open;
    if (cerrar)
    {
        conexion.Open();
    }

    try
    {
        foreach (var tabla in new[] { "Notificacion", "Subtarea", "Tarea", "Materia", "Usuario" })
        {
            if (!tablas.Contains(tabla))
            {
                continue;
            }

            using var comando = conexion.CreateCommand();
            comando.CommandText = "SELECT TOP 1 1 FROM [" + tabla + "]";
            if (comando.ExecuteScalar() != null)
            {
                return true;
            }
        }
    }
    finally
    {
        if (cerrar)
        {
            conexion.Close();
        }
    }

    return false;
}