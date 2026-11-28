# ASEC 815 — Digital Artist Portfolio

Portfolio multipágina construido con HTML, CSS y JavaScript Vanilla (módulos ES).

## Ejecutar localmente
Desde la carpeta del proyecto, inicia un servidor estático. Por ejemplo:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000`.

No abras los HTML directamente con `file://`, porque los servicios usan `fetch()` para cargar los JSON.

## Datos de prueba
- `data/projects.json`: proyectos y categorías.
- `data/logo.json`: identidad y ruta del logo.
- `data/speedpaints.json`: videos/miniaturas.
- `data/commissions.json`: tarjetas de comisión y precios placeholder.
- `data/biography.json`: biografía y redes.

## Preparación para API
`js/services/api.js` centraliza las peticiones. Actualmente `USE_LOCAL_JSON = true` consume los JSON locales. Para conectar una API REST, cambia a `false` y configura `API_BASE_URL`. Los servicios de proyectos y logo ya están separados de la interfaz.

## Tipografías
Georgia se usa como tipografía general. Para Art Nuvo UltraRough, coloca el archivo autorizado `ArtNuvoUltraRough.woff2` en `assets/fonts/`. El CSS ya contiene la declaración `@font-face`; si el archivo no está presente, se utilizará Georgia como respaldo.

## Personalización
- Colores: `css/global/variables.css`
- Proyectos: `data/projects.json`
- Comisiones: `data/commissions.json`
- Logo: `data/logo.json`
- Biografía: `data/biography.json`

## Nota sobre contenido
Las imágenes SVG incluidas son placeholders visuales originales, no obras finales del artista. Sustitúyelas por tus ilustraciones y actualiza las rutas en los JSON.
