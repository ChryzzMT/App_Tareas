# Cómo publicar

El frontend (React + Vite, carpeta `tiendaweb-frontend`) se publica en Vercel. El backend (.NET 10 + EF Core y SQL Server, carpeta `tiendaweb-backend`) se publica en un sitio gratis de [MonsterASP.NET](https://www.monsterasp.net/).

La app no usa rutas en la URL: la pantalla es un estado de React. No hace falta un `vercel.json` con rewrites.

## 1. Sitio gratis y base SQL Server en MonsterASP.NET

1. Entra al panel de MonsterASP.NET y crea una cuenta si todavía no tienes.
2. Crea el sitio: **New website**, o **Websites** → **Add website**.
   - Plan: **Select FREE website**.
   - Dirección: un subdominio libre, por ejemplo `tusitio.runasp.net` (`runasp.net` o `tryasp.net`).
   - Datacenter: Europa. En el plan gratis solo está el EU.
   - Aplicación de ejemplo: **My own application**, para dejar el sitio vacío.
   - Revisa el resumen y pulsa **Create Website**.
3. Crea la base: **Databases** → **Add database**.
   - Plan: **Select FREE database**. Tiene que ser el mismo plan que el sitio; si no, la cadena de acceso local no funciona.
   - Tipo: **SQL Server 2025**. Deja la collation por defecto.
   - Datacenter: Europa, el mismo que el sitio.
   - **Create Database**.
4. Cuando la base aparezca, ábrela → **Users** → **Connection string** del usuario principal.
   - Copia la cadena de **Local access**. El sitio y la base se hablan dentro de la red de MonsterASP.
   - No uses la de **Remote access** para el sitio publicado.

## 2. Variables de entorno

En el sitio: **Scripting** → **Environment variables**. Agrega cada variable y después pulsa **Restart application** para que el proceso las lea.

| Nombre | Valor |
| --- | --- |
| `ASPNETCORE_ENVIRONMENT` | `Production` |
| `ConnectionStrings__DefaultConnection` | La cadena **Local access** del paso anterior, tal cual la copia el panel. |
| `Cors__Origins` | `http://localhost:4200` de momento. En el paso 6 se cambia por el origen real de Vercel. |

`ConnectionStrings__DefaultConnection` reemplaza `ConnectionStrings:DefaultConnection` de `appsettings.json`. En el repositorio esa cadena es solo un placeholder de `localhost`. La de producción no se commitea: vive en la variable de entorno.

`Cors__Origins` son los orígenes permitidos, separados por coma. El backend recorta espacios. La política se sigue llamando `AllowAngular` y permite cualquier encabezado y cualquier método.

Deja `ASPNETCORE_ENVIRONMENT` en `Production`. En `Development` el sitio muestra páginas de error con detalle a cualquier visita.

## 3. Despliegue por Git

1. Abre el sitio y, en el menú izquierdo, **Git deploy**.
2. **GitHub repository URL**: la URL HTTPS del repositorio. Tiene que terminar en `.git`.
3. Si el repositorio es privado, pega un token de acceso personal de GitHub. Si es público, no hace falta. Pulsa **Load**, y elige la rama a publicar (normalmente `main`).
4. Tipo de despliegue: **Build .NET app**.
5. Proyecto: `tiendaweb-backend` (el archivo `tiendaweb-backend/tiendaweb-backend.csproj`).
6. **Enable Git deploy**. Eso solo clona el repo en un área de preparación; todavía no toca el sitio.
7. En la tarjeta **Deploy**, **Pull latest**.
8. En **Build & Publish**, **Build & publish**.

En el plan gratis el despliegue no es automático al hacer push. Cada vez que quieras publicar, repite **Pull latest** y **Build & publish**. El servidor ejecuta `dotnet publish` y copia solo el resultado.

Al arrancar, el backend crea las tablas si aún no existen. No hay migraciones. Si un arranque anterior dejó solo algunas tablas y están vacías, las borra y las vuelve a crear. Las claves hacia `Usuario` no borran en cascada, para que SQL Server acepte el esquema.

## 4. HTTPS gratis por ticket de soporte

En el plan gratis el certificado no se activa solo. Además, el sitio ya tiene que estar publicado: no activan HTTPS en un sitio vacío.

1. **Tickets** → **Open a ticket**.
2. Asunto corto, por ejemplo: `Activar HTTPS en tusitio.runasp.net`.
3. Urgencia: **Low**.
4. En el texto pide que activen HTTPS (Let's Encrypt) para ese sitio.
5. En **Related service** elige el sitio.
6. **Open ticket**.

Soporte revisa el sitio y activa el certificado; suele quedar listo en unos minutos. Prueba `https://tusitio.runasp.net`. Cuando responda, en la página **HTTPS** del sitio puedes poner **HTTPS Redirect** en **Enabled** para mandar `http://` a `https://`. Hazlo solo cuando el `https://` ya abra, para no dejar un bucle de redirección.

Vercel sirve el frontend siempre por HTTPS. El navegador bloquea llamadas desde esa página hacia un API en `http://`, así que la URL del API tiene que ser `https://`.

## 5. Frontend en Vercel

1. En [Vercel](https://vercel.com/) importa el repositorio de GitHub.
2. **Root Directory**: `tiendaweb-frontend`.
3. El framework es Vite. Deja los comandos por defecto: instalar dependencias, `npm run build`, y la carpeta de salida `dist`.
4. Antes de construir, agrega la variable de entorno:
   - Nombre: `VITE_API_URL`
   - Valor: `https://tusitio.runasp.net` (el sitio del paso 4, sin barra al final)
5. Lanza el deploy.

Vite guarda `VITE_API_URL` dentro del build. Si cambias la variable, vuelve a desplegar. En local, si quieres otra URL, copia `tiendaweb-frontend/.env.example` a `.env`. Si no existe, el frontend usa `http://localhost:5056`.

## 6. Actualizar Cors__Origins con el origen de Vercel

Cuando Vercel te dé la dirección, por ejemplo `https://app-tareas.vercel.app`:

1. En MonsterASP, **Environment variables**, cambia `Cors__Origins` a ese origen exacto: esquema `https`, host, sin ruta y sin barra final.
2. Si también quieres seguir probando en local, sepáralos con coma: `https://app-tareas.vercel.app,http://localhost:4200`.
3. **Restart application**.

Tiene que coincidir carácter por carácter con el origen del navegador. Un preview de Vercel (`https://algo-git-rama.vercel.app`) es otro origen y no entra hasta que lo agregues a la misma variable.

## 7. Cambia la contraseña que quedó en el repositorio

`appsettings.json` llegó a tener una cadena de conexión real, con servidor, usuario y contraseña. Este cambio la sustituye por un placeholder de localhost, pero el valor anterior sigue en el historial de git. Cambia esa contraseña en el SQL Server donde se usaba, y no la reutilices en MonsterASP ni en ningún otro sitio. La cadena de producción solo debe vivir en `ConnectionStrings__DefaultConnection`.
