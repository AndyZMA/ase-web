# Fotografías separadas — antes de integrar Sanity

- **Hero:** mantiene 9 fotografías y el orden anterior en `src/content/portfolio.ts`.
- **Archivo visual con revelado:** ahora utiliza 8 rutas independientes: `public/photography/archive/archive-01.jpg` a `archive-08.jpg`.
- Las ocho fotos de `archive/` son **copias temporales** de imágenes actuales (las primeras seis respetan el orden original). Puedes reemplazarlas individualmente manteniendo el mismo nombre y extensión JPG.
- Se corrigieron la ruta con error tipográfico `frane-01.jpeg` → `frame-01.jpeg` y los espacios finales de `frame-06.jpeg`.
- **No se modificaron** `Carousel.tsx`, `FilmArchive.tsx`, `Lightbox.tsx`, `liquid.ts` ni los estilos: el efecto de revelado sigue intacto.
- El nuevo ZIP excluye `.git`, `node_modules`, `dist`, `.astro`, `.sanity` y archivos `.env` para facilitar su descarga. Para usarlo, integra los cambios en tu copia local existente (sin borrar su `.git` ni sus dependencias).
- Antes de publicar el portafolio, ejecuta `npm install` (si es una copia nueva) y `npm run build` desde la raíz Astro.
