using Microsoft.EntityFrameworkCore;
using tiendaweb_backend.Datos;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<Materia> Materias { get; set; }
    public DbSet<Tarea> Tareas { get; set; }
    public DbSet<Subtarea>  Subtareas { get; set; }
    public DbSet<Usuario> Usuarios { get; set; }
    
    public DbSet<Notificacion> Notificaciones { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // SQL Server rechaza dos cascadas hacia Usuario (error 1785).
        // Borrar una tarea sigue en cascada hacia subtareas y notificaciones.
        foreach (var clave in modelBuilder.Model.GetEntityTypes().SelectMany(tipo => tipo.GetForeignKeys()))
        {
            if (clave.PrincipalEntityType.ClrType == typeof(Usuario))
            {
                clave.DeleteBehavior = DeleteBehavior.NoAction;
            }
        }
    }
}