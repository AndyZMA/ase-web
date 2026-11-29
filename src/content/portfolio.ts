export interface Photo { id: number; src: string; alt: string }
export const photos: Photo[] = [
  {
    "id": 0,
    "src": "/photography/frane-01.jpeg",
    "alt": "Fotografía del archivo 1"
  },
  {
    "id": 1,
    "src": "/photography/frame-02.jpeg",
    "alt": "Fotografía del archivo 2"
  },
  {
    "id": 2,
    "src": "/photography/frame-03.jpg",
    "alt": "Fotografía del archivo 3"
  },
  {
    "id": 3,
    "src": "/photography/frame-04.jpg",
    "alt": "Fotografía del archivo 4"
  },
  {
    "id": 4,
    "src": "/photography/frame-05.jpg",
    "alt": "Fotografía del archivo 5"
  },
  {
    "id": 5,
    "src": "/photography/frame-06.jpeg  ",
    "alt": "Fotografía del archivo 6"
  },
  {
    "id": 6,
    "src": "/photography/frame-07.jpg",
    "alt": "Fotografía del archivo 7"
  },
  {
    "id": 7,
    "src": "/photography/frame-08.jpeg",
    "alt": "Fotografía del archivo 8"
  },
  {
    "id": 8,
    "src": "/photography/frame-09.jpg",
    "alt": "Fotografía del archivo 9"
  }
];
export const heroPhotos = [5,0,7,1,4,6,3,2,8].map(i => photos[i]);
export const archivePhotos = [6,1,5,4,7,3].map(i => photos[i]);
