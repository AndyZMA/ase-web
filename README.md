# Asenet Monte — Astro + React (V7)

Migración de la V6. Node 22.12+.

```sh
npm install
npm run check
npm run dev
npm run build
npm run preview
```

Astro renderiza las secciones editoriales; React hidrata el carrusel y el archivo visual. `src/content/portfolio.ts` es la fuente local tipada; sustituirla por un adaptador Sanity cuando exista el proyecto CMS. `src/lib/liquid.ts` encapsula Canvas 2D y devuelve una función de limpieza. `src/lib/stack.ts` controla las secciones apiladas. Los recursos se extraen del prototipo a `public/`. CSS global conserva la cascada visual original; no se ha rediseñado.

## Publicación
Netlify: importar repositorio, build `npm run build`, publicar `dist`. El prototipo lleva noindex (no es autenticación); no publicar sin permiso de la autora. Contacto pendiente. Las imágenes son las del prototipo, no originales de alta resolución. No hay CMS conectado ni WebGL en esta entrega. Google Fonts requiere conexión para Bodoni.

## Verificación manual
Comprobar móvil y escritorio: carrusel y swipe, teclado y Escape en lightbox, revelado al entrar en pantalla, hilos tras redimensionar, secciones sticky, navegación a contacto y movimiento reducido. Revisar con fotografías originales antes de producción.

## V8 — WebGL / GLSL

`src/lib/liquid.ts` selects native WebGL 1 with raw GLSL shaders in `src/shaders/`. The previous Canvas 2D engine is retained in `liquid2d.ts`. No additional npm dependency is needed. The shader uses procedural noise, a moving reveal mask, texture distortion, pigment, highlights and droplets; it is not a physical fluid solver. At most two GPU reveals run concurrently; other prints use Canvas 2D. GPU resources are released after each reveal or unmount. Reduced motion skips the effect. Shader compilation, browser rendering and production build must be verified locally with `npm install`, `npm run check`, `npm run build`, and `npm run dev`.
