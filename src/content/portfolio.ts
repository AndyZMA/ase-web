/**
 * Fotografías del portafolio.
 *
 * Por ahora, las dos secciones utilizan archivos locales INDEPENDIENTES.
 * El hero conserva sus 9 imágenes y el archivo visual tiene 8 copias
 * temporales bajo /public/photography/archive/ para sustituirlas después.
 *
 * En la siguiente etapa reemplazaremos estos arreglos por contenido de Sanity.
 */
export interface Photo { id: number; src: string; alt: string }

// Carrusel de portada: mantiene las nueve fotografías y su orden original.
export const heroPhotos: Photo[] = [
  { id: 6, src: '/photography/frame-06.jpeg', alt: 'Fotografía del archivo 6' },
  { id: 1, src: '/photography/frame-01.jpeg', alt: 'Fotografía del archivo 1' },
  { id: 8, src: '/photography/frame-08.jpeg', alt: 'Fotografía del archivo 8' },
  { id: 2, src: '/photography/frame-02.jpeg', alt: 'Fotografía del archivo 2' },
  { id: 5, src: '/photography/frame-05.jpg', alt: 'Fotografía del archivo 5' },
  { id: 7, src: '/photography/frame-07.jpg', alt: 'Fotografía del archivo 7' },
  { id: 4, src: '/photography/frame-04.jpg', alt: 'Fotografía del archivo 4' },
  { id: 3, src: '/photography/frame-03.jpg', alt: 'Fotografía del archivo 3' },
  { id: 9, src: '/photography/frame-09.jpg', alt: 'Fotografía del archivo 9' },
]

// Archivo visual: ocho rutas independientes, listas para reemplazar cada foto.
// Las primeras seis conservan el orden visual que tenía el archivo.
// Las dos últimas son espacios nuevos. Por ahora son copias de imágenes existentes.
export const archivePhotos: Photo[] = [
  { id: 101, src: '/photography/archive/archive-01.jpg', alt: 'Fotografía del archivo visual 1' },
  { id: 102, src: '/photography/archive/archive-02.jpg', alt: 'Fotografía del archivo visual 2' },
  { id: 103, src: '/photography/archive/archive-03.jpg', alt: 'Fotografía del archivo visual 3' },
  { id: 104, src: '/photography/archive/archive-04.jpg', alt: 'Fotografía del archivo visual 4' },
  { id: 105, src: '/photography/archive/archive-05.jpg', alt: 'Fotografía del archivo visual 5' },
  { id: 106, src: '/photography/archive/archive-06.jpg', alt: 'Fotografía del archivo visual 6' },
  { id: 107, src: '/photography/archive/archive-07.jpg', alt: 'Fotografía del archivo visual 7 (temporal)' },
  { id: 108, src: '/photography/archive/archive-08.jpg', alt: 'Fotografía del archivo visual 8 (temporal)' },
]
