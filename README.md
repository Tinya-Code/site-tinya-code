# Tinyacode Platform (`tinyacode-page`)

Monorepo con tres aplicaciones integradas para la marca **Tinyacode**:

| Carpeta | Tecnología | Propósito |
| --- | --- | --- |
| [`web/`](./web) | Astro 5 SSG + Tailwind CSS v4 + `@astrojs/sitemap` | Sitio público optimizado para SEO, diseño atómico, animaciones avanzadas en CSS y sincronización opcional con el CMS. |
| [`admin/`](./admin) | Angular 22 + `@tinya-code/gas-admin-ui` + Tailwind CSS v4 | Panel de administración CMS, CRM de clientes, proyectos, tareas (Kanban), calendario interactivo, timeline de actividad y bóveda de recursos dev. |
| [`api/`](./api) | Google Apps Script + Google Sheets + `@tinya-code/gas-admin` | Backend declarativo con schemas, acciones síncronas (`dashboard`, `public-content`) y seeds iniciales. |

## Paleta oficial de marca

| Token | Hex | Uso |
| --- | --- | --- |
| `--color-primary` | `#8A51DF` | Marca principal, botones, acentos activos |
| `--color-secondary` | `#FCAD2F` | Resaltados y CTAs sobre fondo oscuro (siempre con texto `#2C1F4D`) |
| `--color-accent` | `#F13D49` | Estados de alerta, badges de descuento y acentos energéticos |
| `--color-light` | `#F9ECEB` | Superficies cálidas y fondos suaves |
| `--color-dark` | `#2C1F4D` | Hero, topbar, contacto, footer y texto principal |

## Comandos principales (desde la raíz)

```bash
# Desarrollo
npm run dev:web      # Astro en http://localhost:4321
npm run dev:admin    # Angular Admin en http://localhost:4200

# Build
npm run build:api    # Genera api/tinya/.generated/{manifest.json,appsscript.json,Code.js}
npm run build:admin  # Compila admin/dist/admin/browser
npm run build:web    # Genera web/dist con rutas estáticas y sitemap-index.xml
npm run build:all    # Ejecuta los tres builds en orden
```

## Configuración inicial

### 1. Backend API (`api/`)
```bash
cd api
npm install
npm run build
```
1. Crear o vincular el proyecto de Google Apps Script y completar `scriptId` en `api/.clasp.json`.
2. Ejecutar `npm run deploy` para subir `Code.js` y publicar el Web App (`/exec`).
3. Abrir el editor de Apps Script y ejecutar **`setupAll()`** una sola vez para crear la hoja de cálculo, todas las pestañas, el trigger `tinyaTick`, las claves y los seeds iniciales.
4. Opcionalmente completar las *Script Properties* creadas como placeholders:
   - `VERCEL_DEPLOY_HOOK_URL` (para rebuild automático de `web/` cuando cambie contenido CMS)
   - `FIREBASE_WEB_API_KEY` y `FIREBASE_PROJECT_ID` (para autenticación federada)
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_BASE_FOLDER` (para subidas firmadas)

### 2. Admin & CRM (`admin/`)
1. Editar `admin/src/environments/environment.ts` y `environment.development.ts` con:
   - `apiUrl`: URL `/exec` de tu Web App desplegada.
   - `firebase`: configuración web de tu proyecto Firebase.
2. Instalar e iniciar:
```bash
cd admin
npm install
npm start
```

### 3. Sitio público (`web/`)
1. Opcionalmente crear `web/.env` (ver `web/.env.example`):
   ```env
   PUBLIC_GAS_API_URL=https://script.google.com/macros/s/TU_ID/exec
   ```
   Si no se define `PUBLIC_GAS_API_URL` (o la API no responde en build), Astro usa automáticamente los datos locales tipados de `web/src/data/`.
2. Instalar e iniciar:
```bash
cd web
npm install
npm run dev
```

## Seguridad y buenas prácticas
- Nunca subas `.env`, claves privadas ni `api/tinya/.generated/Code.js` al repositorio.
- Los roles del panel (`staff`, `admin`, `superadmin`, `root`) se validan en el backend GAS en cada petición; la visibilidad en UI es solo experiencia de usuario.
- Al usar Vercel en plan hobby con un monorepo que contiene `api/`, despliega `web/` y `admin/` apuntando cada proyecto a su subcarpeta (`Root Directory`) o ignora `api/` para evitar que Vercel interprete archivos `.js` como Serverless Functions.
