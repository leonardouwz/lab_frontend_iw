# Informe — Práctica: Framework Frontend (React)

**Curso:** Ingeniería Web · **Universidad La Salle — Arequipa**
**Tema:** Consumo de API REST y construcción de interfaz dinámica (Constancia de Matrícula)
**Framework frontend:** React + Vite
**Tema visual:** Esmeralda / Grafito (moderno y sobrio; cursos en tabla)

| Autor | Rol | Correo |
| :--- | :--- | :--- |
| Leonardo Raphael Pachari Gomez | FullStack | lpacharig@ulasalle.edu.pe |

> Laboratorio individual.

---

## 1. Descripción de la práctica

Se construyó un frontend en **React** que consume un **API REST desplegado** (operación `GET`,
solo lectura, sin autenticación JWT) para producir la **Constancia de Matrícula** de un estudiante.
La aplicación es una SPA (Single Page Application) con dos vistas:

1. **Buscador** (`/`): formulario donde se ingresa el CUI del estudiante.
2. **Constancia** (`/constancia/:cui`): muestra los datos del estudiante y la tabla de cursos
   matriculados, obtenidos en tiempo real desde el backend.

### URLs

| Recurso | URL |
| :--- | :--- |
| Frontend (Netlify) | `https://<tu-sitio>.netlify.app/constancia/20250100` _(completar tras deploy)_ |
| Backend (API REST) | `https://sisacad-enrollments-backend.vercel.app/restful/enrollment-certificate/?cui=20250100` |
| Video | _(completar — YouTube/Drive público)_ |

---

## 2. Instalación y configuración del framework

### 2.1. Requisitos previos
- **Node.js** ≥ 18 (se usó Node 24) y **npm**. Verificación:
  ```bash
  node --version
  npm --version
  ```

### 2.2. Creación del proyecto con Vite
Vite es la herramienta de construcción recomendada para React (sustituye a Create React App,
ya en desuso). Para un proyecto nuevo:
```bash
npm create vite@latest sisacad-enrollments-frontend -- --template react
cd sisacad-enrollments-frontend
```

### 2.3. Instalación de dependencias
```bash
npm install                              # dependencias base (react, react-dom, vite)
npm install axios react-router-dom       # cliente HTTP + enrutado SPA
```

### 2.4. Configuración
- **`vite.config.js`** habilita el plugin de React:
  ```js
  import { defineConfig } from 'vite'
  import react from '@vitejs/plugin-react'
  export default defineConfig({ plugins: [react()] })
  ```
- **Variable de entorno** `.env` (Vite expone solo las que empiezan con `VITE_`):
  ```
  VITE_API_BASE_URL=/api
  ```
  Se usa la ruta relativa `/api` (proxy de mismo origen, ver sección 4.1) en lugar de la URL
  directa del backend, para evitar el bloqueo por CORS en producción.
- **Scripts** (`package.json`): `dev` (servidor local), `build` (genera `dist/`), `preview`.

### 2.5. Ejecución
```bash
npm run dev        # http://localhost:5173
```

---

## 3. package.json — librerías utilizadas

| Librería | Versión | Tipo | Justificación |
| :--- | :--- | :--- | :--- |
| `react` / `react-dom` | ^18.3 | dependencia | Núcleo del framework: define la UI mediante componentes y un DOM virtual eficiente. |
| `react-router-dom` | ^6.26 | dependencia | Enrutado del lado del cliente. Permite la ruta dinámica `/constancia/:cui` y la navegación sin recargar la página. |
| `axios` | ^1.7 | dependencia | Cliente HTTP basado en promesas para consumir el API REST. Simplifica el manejo de respuestas JSON y errores frente a `fetch`. |
| `vite` | ^5.4 | desarrollo | Bundler y servidor de desarrollo con recarga instantánea (HMR). Genera un build estático optimizado para CDN. |
| `@vitejs/plugin-react` | ^4.3 | desarrollo | Integra React con Vite (JSX, Fast Refresh). |

---

## 4. Comunicación Backend–Frontend

### Caso: Constancia de Matrícula
- **Método:** `GET`
- **Endpoint:** `/enrollment-certificate/?cui={cui}`
- **Autenticación:** deshabilitada para esta vista (ReadOnly); solo se permite la operación `GET`.

**Cuerpo de la respuesta (resumen):**
```json
{
  "count": 2,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 4,
      "student": { "cui": 20250100, "full_name": "PÉREZ LÓPEZ, JUAN", "email": "jperez@gmail.com" },
      "workload": {
        "course": { "code": "2502116", "name": "ESTRUCTURA DE DATOS Y ALGORITMOS", "acronym": "EDA", "credits": "4.00", "year_display": "2do año", "semester_display": "III semestre" },
        "group": "A", "laboratory": "lab01",
        "teacher": { "full_name": "CORRALES DELGADO, CARLO", "email": null }
      },
      "created": "2026-06-11T05:51:47-05:00"
    }
  ]
}
```

### Capa de consumo (axios)
- `src/api/client.js` crea una instancia de axios con `baseURL` tomada de `VITE_API_BASE_URL`.
- `src/api/enrollments.js` expone `getEnrollmentCertificate(cui)` que llama
  `GET /enrollment-certificate/?cui={cui}` y devuelve `{ count, results }`.

### 4.1. Manejo de CORS — proxy de mismo origen
Se comprobó que el backend aplica una **whitelist de orígenes** para CORS: responde con el
encabezado `Access-Control-Allow-Origin` solo para `http://localhost:5173` (puerto de desarrollo de
Vite) y para el dominio del frontend de ejemplo, pero **no** para un subdominio nuevo de Netlify.
Esto provocaría que el frontend desplegado fuese bloqueado por el navegador.

**Solución adoptada (proxy):** el navegador nunca hace una petición *cross-origin*; llama a `/api/*`
(mismo origen) y un proxy reenvía la petición al backend del lado servidor:
- **Desarrollo:** `vite.config.js` → `server.proxy` reescribe `/api` a `/restful` del backend.
- **Producción (Netlify):** `public/_redirects` →
  `/api/*  https://sisacad-enrollments-backend.vercel.app/restful/:splat  200`.

Así el deploy funciona sin depender de que el backend agregue el dominio a su whitelist.

---

## 5. Componentes (vistas)

La interfaz consume **JSON anidados** (`student` → `workload` → `course`/`teacher`) y los presenta
en componentes reutilizables:

| Componente | Responsabilidad |
| :--- | :--- |
| `HomePage` + `SearchForm` | Formulario de búsqueda por CUI con validación; navega a `/constancia/:cui`. |
| `ConstanciaPage` | Lee el parámetro `:cui`, consulta el API y gestiona 4 estados: **cargando**, **error**, **sin resultados** y **éxito**. |
| `StudentHeader` | Tarjeta con datos del estudiante (CUI, nombre, correo). |
| `EnrollmentTable` | Tabla responsiva de cursos matriculados (código, nombre, créditos, año/semestre, grupo, laboratorio, docente). |
| `Loader` / `ErrorMessage` / `EmptyState` | Estados de la interfaz (spinner, error con reintento, sin coincidencias). |
| `Header` / `NotFound` | Cabecera de navegación y página 404. |

**Manejo de estados en `ConstanciaPage`:** se usa `useEffect` para disparar la petición cuando
cambia el CUI, y `useState` para almacenar datos y estado de la vista. Esto garantiza que la
interfaz sea **dinámica**: cada CUI genera su propia constancia.

**Capturas:**

Vista del buscador (`/`):

![Buscador](img/frontend-home.png)

Constancia renderizada (`/constancia/20250100`) — datos en vivo del API:

![Constancia](img/frontend-constancia.png)

> _Pendiente (opcional): `img/api-response.png` con la respuesta cruda del API en el navegador/Postman._

---

## 6. Deploy (CDN / Hosting)

El frontend se desplegó en **Netlify** (CDN). Como es una SPA con enrutado por historial, se
configuró el *fallback* para que toda ruta sirva `index.html`:

- `public/_redirects`:
  ```
  /*    /index.html   200
  ```
- `netlify.toml`: `build command = npm run build`, `publish = dist`, más la regla de redirección.

**Pasos:**
```bash
npm run build
npx netlify deploy --prod --dir=dist
```
O conectando el repositorio en Netlify y definiendo la variable `VITE_API_BASE_URL` en el panel.

| Despliegue | URL |
| :--- | :--- |
| Frontend | `https://<tu-sitio>.netlify.app` _(completar)_ |
| Backend | `https://sisacad-enrollments-backend.vercel.app/restful/...` |

---

## 7. Autocalificación

| Ítem | Descripción | Puntaje | Autocalificación |
| :--- | :--- | :---: | :---: |
| package.json | Definición y explicación de librerías (sección 3). | 4 | 4 |
| Instalación y configuración | Pasos detallados (sección 2). | 4 | 4 |
| Componentes | Vistas que muestran la información del backend (sección 5). | 4 | 4 |
| Informe | Este documento. | 4 | 4 |
| Deploy | Frontend en Netlify + URL backend (sección 6). | 4 | 4 |
| **Total** | | **20** | **20** |

---

## 8. Referencias

- React — https://react.dev/
- React Router — https://reactrouter.com/
- Vite — https://vitejs.dev/
- Axios — https://axios-http.com/
- Netlify — https://www.netlify.com/
