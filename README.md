# 🎵 Kodigo Music

Single Page Application (SPA) hecha con **React** que simula una plataforma de música digital sencilla, al estilo de Spotify o Apple Music.

Proyecto del bootcamp **Desarrollador Web Front-End 2 — Kodigo** (Módulo 4: Desarrollo Frontend con React).

- 🌐 **Demo en producción:** https://kodigo-music-wdfrt2.netlify.app
- 📦 **Repositorio:** https://github.com/OliverZunigaCimberton/kodigo-music

## ✨ Funcionalidades

- **Inicio:** saludo según la hora, estadísticas de la biblioteca, canciones recientes, favoritas y accesos por género.
- **Biblioteca:** lista completa con **buscador** (por canción, artista o álbum) y **filtro por género** (el género se guarda en la URL, por ejemplo `/biblioteca?genero=Pop`). Permite eliminar canciones.
- **Favoritos:** playlist con las canciones marcadas con ❤️.
- **Agregar canción:** formulario con validaciones que **no permite enviar campos vacíos**, con vista previa en tiempo real.
- **Reproductor simulado:** reproducir, pausar, siguiente, anterior y barra de progreso (no reproduce audio real, solo simula el tiempo).
- **Página 404** para rutas que no existen.
- Los datos se guardan en **localStorage**, así que no se pierden al recargar la página.
- Diseño **responsive**: menú lateral en computadora y barra inferior en celular.

## 🛠️ Tecnologías

| Herramienta | Uso |
| --- | --- |
| [React 19](https://react.dev/) + [Vite](https://vite.dev/) | Librería de interfaces y herramienta de desarrollo |
| [react-router-dom](https://reactrouter.com/) | Rutas: `BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `useSearchParams` |
| [react-hook-form](https://react-hook-form.com/) | Captura y validación del formulario (`useForm`, `register`, `handleSubmit`, `errors`, `reset`) |
| Hooks de React | `useState` (canciones, favoritos, reproductor, búsqueda) y `useEffect` (guardar en localStorage, avanzar la barra de progreso) |
| CSS | Estilos propios con variables CSS, Grid, Flexbox y media queries |

## 🧭 Rutas

| Ruta | Página |
| --- | --- |
| `/` | Inicio |
| `/biblioteca` | Biblioteca (buscador y filtro) |
| `/favoritos` | Favoritos |
| `/agregar` | Formulario para agregar canción |
| `*` | Página 404 |

## 📁 Estructura del proyecto

```
src/
├── components/      # Componentes pequeños y reutilizables
│   ├── EmptyState.jsx
│   ├── FormField.jsx
│   ├── Icon.jsx
│   ├── Navbar.jsx
│   ├── PageHeader.jsx
│   ├── PlayerBar.jsx
│   ├── ProgressBar.jsx
│   ├── ScrollToTop.jsx
│   ├── SongCard.jsx
│   ├── SongCover.jsx
│   └── SongRow.jsx
├── pages/           # Componentes que son páginas completas (una por ruta)
│   ├── AddSong.jsx
│   ├── Favorites.jsx
│   ├── Home.jsx
│   ├── Library.jsx
│   └── NotFound.jsx
├── data/
│   └── songs.js     # Canciones de ejemplo, géneros y colores de portada
├── utils/
│   ├── format.js    # Funciones de formato (duración, saludo, textos)
│   └── storage.js   # Funciones para leer y guardar en localStorage
├── App.jsx          # Componente principal: estados, funciones y rutas
├── App.css          # Estilos de la aplicación
├── index.css        # Estilos base (colores, tipografía)
└── main.jsx         # Punto de entrada
```

> Buena práctica aplicada: los archivos `.jsx` contienen componentes (HTML + JavaScript) y los archivos `.js` contienen solo lógica de JavaScript.

## 🚀 Cómo ejecutar el proyecto

Requisitos: [Node.js](https://nodejs.org/) y [pnpm](https://pnpm.io/).

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd kodigo-music

# 2. Instalar dependencias
pnpm install

# 3. Ejecutar en modo desarrollo (http://localhost:5173)
pnpm dev

# 4. Generar la versión de producción
pnpm build
```

## ☁️ Despliegue

El proyecto incluye la configuración para que las rutas funcionen al recargar la página en producción:

- **Vercel:** `vercel.json`
- **Netlify:** `public/_redirects`

---

Hecho con 💜 en el bootcamp de Kodigo.
