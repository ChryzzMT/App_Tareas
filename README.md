# Priorizador de tareas

Aplicación web académica para la materia **Interacción Humano-Computador (ISW-231)** de la **Universidad Católica Boliviana "San Pablo", sede Santa Cruz**. Permite organizar materias y entregas académicas, priorizar tareas según su impacto y esfuerzo, y hacer seguimiento de pendientes, completadas y vencidas.

## Integrantes

- Christian Machicado
- Juan Escalante
- Misael

## Aplicación publicada

- Frontend (Vercel): https://priorizadortareas.vercel.app
- API / Swagger (MonsterASP.NET): https://priorizadortareas.runasp.net/swagger/index.html

Los pasos de publicación están en [DEPLOY.md](DEPLOY.md).

## Funcionalidades

- Crear cuenta e iniciar sesión.
- Crear, editar, completar y eliminar tareas.
- Ver tareas pendientes, completadas y vencidas.
- Crear, editar y eliminar materias.
- Ver y crear subtareas de una tarea.
- Ver el calendario del mes, con las tareas en su día.
- Ver la matriz de impacto y esfuerzo, dividida en cuatro cuadrantes.

Con sesión iniciada, el logo del encabezado lleva a **Tareas**. En móvil, el menú se cierra con `Escape` o tocando fuera; al abrirlo, el foco pasa al primer enlace.

## Tecnologías

**Frontend** (carpeta `tiendaweb-frontend`)

- React 19
- Vite 8
- Tailwind CSS 4 (plugin `@tailwindcss/vite`)

**Backend** (carpeta `tiendaweb-backend`)

- ASP.NET Core Web API sobre .NET 10
- Entity Framework Core 10 con el proveedor de SQL Server
- SQL Server
- Swagger (Swashbuckle) para documentar y probar el API

## Requisitos

- **Node.js** 20.19 o superior, o 22.12 o superior (lo exige Vite 8), con npm.
- **SDK de .NET 10**.
- **SQL Server** accesible desde el equipo (por ejemplo SQL Server Express, LocalDB o un contenedor).

### Cadena de conexión

El backend lee la cadena de conexión `ConnectionStrings:DefaultConnection`. En `tiendaweb-backend/appsettings.json` hay un valor de ejemplo para desarrollo local:

```json
"Server=localhost;Database=database_APPTODOLIST;Trusted_Connection=True;TrustServerCertificate=True"
```

Ese valor usa autenticación integrada de Windows (`Trusted_Connection=True`), que solo funciona en Windows. Se puede cambiar sin tocar el código:

- Editando `ConnectionStrings:DefaultConnection` en `appsettings.json`.
- Creando `tiendaweb-backend/appsettings.Development.json` (está en `.gitignore`), que se carga cuando el entorno es `Development`.
- Definiendo la variable de entorno `ConnectionStrings__DefaultConnection`, que reemplaza el valor de `appsettings.json`. Así se configura la base de producción.

Por ejemplo, con usuario y contraseña de SQL Server:

```text
Server=localhost;Database=database_APPTODOLIST;User Id=sa;Password=TU_PASSWORD;TrustServerCertificate=True
```

Al arrancar, el backend crea la base y las tablas si no existen (`EnsureCreated`); no hace falta ejecutar migraciones.

### URL del API y CORS

- El frontend llama al API indicado en la variable `VITE_API_URL`. Si no se define, usa `http://localhost:5056`. `tiendaweb-frontend/.env.example` muestra cómo definirla en un archivo `.env`.
- El backend acepta peticiones solo desde los orígenes indicados en `Cors:Origins` (varios separados por coma). Por defecto es `http://localhost:4200`, y se puede reemplazar con la variable de entorno `Cors__Origins`. Por eso el servidor de desarrollo de Vite usa el puerto 4200.

## Cómo ejecutarlo en local

Hacen falta dos terminales.

### 1. Backend

```bash
cd tiendaweb-backend
dotnet restore
dotnet run
```

El API queda en `http://localhost:5056` y Swagger en `http://localhost:5056/swagger`.

### 2. Frontend

```bash
cd tiendaweb-frontend
npm install
npm run dev
```

Abrir **http://localhost:4200**.

Si el API corre en otra dirección, copiar `.env.example` a `.env` dentro de `tiendaweb-frontend` y cambiar `VITE_API_URL`.

Para comprobar que el frontend compila:

```bash
npm run build
```

Genera la carpeta `dist`.

## Estructura del repositorio

```text
App_Tareas/
├── README.md
├── DEPLOY.md                   pasos para publicar frontend y backend
├── tiendaweb.sln
├── tiendaweb-backend/
│   ├── Controllers/            endpoints del API (usuarios, tareas, materias, subtareas, calendario, impacto-esfuerzo)
│   ├── Negocio/                lógica de cada módulo
│   ├── Datos/                  entidades y AppDbContext
│   ├── Properties/
│   │   └── launchSettings.json puerto local 5056
│   ├── Program.cs              configuración, CORS y creación de tablas
│   ├── appsettings.json        cadena de conexión y orígenes CORS
│   └── tiendaweb-backend.csproj
└── tiendaweb-frontend/
    ├── .env.example            ejemplo de VITE_API_URL
    ├── index.html
    ├── vite.config.js          puerto 4200 y Tailwind
    ├── package.json
    ├── README.md               detalle de componentes y heurísticas de Nielsen
    ├── public/
    └── src/
        ├── main.jsx            arranca React
        ├── App.jsx             sesión, vista actual y callbacks
        ├── index.css           Tailwind y colores
        ├── data/
        │   ├── api.js          peticiones al backend con fetch
        │   └── fechas.js
        └── components/         componentes de cada pantalla
```
