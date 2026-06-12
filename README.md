# SisAcad · Frontend Constancia de Matrícula (React)

Frontend desarrollado en **React + Vite** para la práctica de *Framework Frontend* del curso
Ingeniería Web. La aplicación consume un **API REST ya desplegado** (solo lectura, método GET) y
produce una interfaz dinámica con la **Constancia de Matrícula** de un estudiante a partir de su CUI.

> **Diseño:** tema *Esmeralda / Grafito* — estética moderna y sobria, con los cursos en una
> **tabla** responsiva.

## 🔗 URLs

| Recurso | URL |
| :--- | :--- |
| **Frontend (Netlify)** | _pendiente de desplegar_ → `https://<tu-sitio>.netlify.app` |
| **Backend (API REST)** | https://sisacad-enrollments-backend.vercel.app/restful/enrollment-certificate/?cui=20250100 |


Ejemplo de ruta del frontend: `/(tu-sitio)/constancia/20250100`

## 🧩 Stack y librerías (package.json)

| Librería | Tipo | Uso |
| :--- | :--- | :--- |
| `react` / `react-dom` | dependencia | Núcleo de la UI declarativa basada en componentes. |
| `react-router-dom` | dependencia | Enrutado SPA: rutas `/` y `/constancia/:cui` con parámetro dinámico. |
| `axios` | dependencia | Cliente HTTP para consumir el API REST (peticiones GET). |
| `vite` + `@vitejs/plugin-react` | desarrollo | Servidor de desarrollo y empaquetado para producción (build estático para CDN). |

## ⚙️ Requisitos

- Node.js ≥ 18 (probado con Node 24) y npm.

## 🚀 Puesta en marcha (local)

```bash
# 1. Instalar dependencias
npm install

# 2. Variables de entorno (ya incluida .env; copiar de la plantilla si falta)
cp .env.example .env

# 3. Modo desarrollo
npm run dev          # http://localhost:5173

# 4. Build de producción + previsualización
npm run build        # genera dist/
npm run preview
```

### Variables de entorno

| Variable | Descripción | Valor |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Base URL que consume el frontend. Por defecto usa el **proxy de mismo origen** `/api`. | `/api` |

> **Sobre CORS y el proxy:** el backend aplica una *whitelist* de orígenes (acepta
> `http://localhost:5173` y el dominio del frontend de ejemplo, pero **no** un subdominio nuevo de
> Netlify). Para que el deploy funcione sin depender de esa whitelist, el frontend llama a `/api/*`
> (mismo origen) y el proxy reenvía la petición al backend del lado servidor: en desarrollo lo hace
> Vite (`server.proxy` en `vite.config.js`) y en producción Netlify (`public/_redirects`). Así no
> hay petición *cross-origin* desde el navegador y se evita el bloqueo por CORS.

## 🗂️ Estructura

```
src/
  api/            # client.js (axios) + enrollments.js (servicio del endpoint)
  components/     # Header, SearchForm, StudentHeader, EnrollmentTable, Loader, ErrorMessage, EmptyState
  pages/          # HomePage (buscador), ConstanciaPage (constancia), NotFound
  App.jsx         # layout + rutas
  main.jsx        # punto de entrada (BrowserRouter)
public/
  _redirects      # fallback SPA para Netlify
netlify.toml      # configuración de build/redirects
```

## 🌐 Despliegue en Netlify

La SPA usa enrutado por historial, por lo que cualquier ruta debe servir `index.html`. Esto se
resuelve con `public/_redirects` y `netlify.toml` (`/* → /index.html 200`).

**Opción A — CLI:**
```bash
npm run build
npx netlify deploy --prod --dir=dist
```

**Opción B — Git:** conectar el repositorio en Netlify con
`build command = npm run build`, `publish directory = dist` y definir la variable
`VITE_API_BASE_URL` en *Site settings → Environment variables*.

## 📡 API consumida

- **Método:** `GET` (ReadOnly, sin autenticación JWT)
- **Endpoint real:** `/enrollment-certificate/?cui={cui}` sobre
  `https://sisacad-enrollments-backend.vercel.app/restful`
- **Endpoint visto por el navegador (proxy):** `/api/enrollment-certificate/?cui={cui}`
- **Respuesta:** `{ count, next, previous, results[] }`, donde cada `result` contiene
  `student`, `workload.course`, `workload.teacher` y la fecha de matrícula.

## 👤 Autor

- **Leonardo Raphael Pachari Gomez** — lpacharig@ulasalle.edu.pe

Universidad La Salle — Arequipa · Ingeniería Web
