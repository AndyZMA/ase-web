# Asenet Monte — Astro + React (V8.1)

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
Netlify: importar repositorio, build `npm run build`, publicar `dist`. El prototipo lleva noindex (no es autenticación); no publicar sin permiso de la autora. Contacto pendiente. Las imágenes son las del prototipo, no originales de alta resolución. No hay CMS conectado. Bodoni Moda va autoalojada en `public/fonts/` (sin Google Fonts ni dependencia npm), con preload en `BaseLayout.astro` y `font-display:block`.

## Verificación manual
Comprobar móvil y escritorio: carrusel y swipe, teclado y Escape en lightbox, revelado al entrar en pantalla, hilos tras redimensionar, secciones sticky, navegación a contacto y movimiento reducido. Revisar con fotografías originales antes de producción.

## V8 — WebGL / GLSL

`src/lib/liquid.ts` selects native WebGL 1 with raw GLSL shaders in `src/shaders/`. The previous Canvas 2D engine is retained in `liquid2d.ts`. No additional npm dependency is needed. The shader uses procedural noise, a moving reveal mask, texture distortion, pigment, highlights and droplets; it is not a physical fluid solver. At most two GPU reveals run concurrently; other prints use Canvas 2D. GPU resources are released after each reveal or unmount. Reduced motion skips the effect. Shader compilation, browser rendering and production build must be verified locally with `npm install`, `npm run check`, `npm run build`, and `npm run dev`.

## V8.1
- `stack.ts` incluye el hero: en pantallas de ~768 px de alto ya no queda cortado el enlace de scroll ni las flechas. Alturas del strip limitadas por `vh`.
- `liquid.frag`: `highp` cuando existe, hash sin `sin()` (evita overflow en fp16 móvil) y early-out fuera de la banda de líquido.
- Carrusel: el swipe exige gesto horizontal (`touch-action: pan-y`), flechas ←/→ de teclado y `role="group"`.
- `global.css` consolidado: variables (`--wine`, `--wine-deep`, `--paper`), sin reglas anuladas, botones con `.round-btn`.
- Títulos de 01 y 04 usan `--wine-deep` (#4a0a14), contraste ≈ 9:1 sobre el papel con grano (antes ≈ 6.7:1).
- Tipografía de títulos: con `font-optical-sizing:auto` Bodoni Moda usa `opsz` 96 en títulos grandes y los trazos finos (t, a, b, r) casi desaparecen. `h1`/`h2` fijan `opsz` 36, peso 500 y `letter-spacing:-.02em`. Si algún título grande se siente aún frágil, baja `opsz` (24–30) en `global.css`.
- Móvil: la fuente se precarga y usa `font-display:block` (antes `swap` mostraba una serif genérica y cambiaba después). `stack.ts` mide `100svh` con una sonda en vez de `innerHeight`, que cambia con la barra de URL de Android y movía los paneles.
