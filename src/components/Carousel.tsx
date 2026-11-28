import { useRef, useState } from 'react';
import type { KeyboardEvent, TouchEvent } from 'react';
import type { Photo } from '../content/portfolio';
import Lightbox from './Lightbox';

const SWIPE_MIN_PX = 35;
const SWIPE_AXIS_RATIO = 1.5; // el gesto debe ser claramente horizontal

export default function Carousel({ photos }: { photos: Photo[] }) {
  const [position, setPosition] = useState(0);
  const [selected, setSelected] = useState<Photo | null>(null);
  const touchStart = useRef({ x: 0, y: 0 });

  const move = (delta: number) =>
    setPosition((p) => (p + delta + photos.length) % photos.length);

  if (!photos.length) return null;

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: TouchEvent) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    // Un scroll vertical con deriva lateral ya no cambia de foto.
    if (Math.abs(dx) > SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy) * SWIPE_AXIS_RATIO) {
      move(dx < 0 ? 1 : -1);
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') move(-1);
    else if (e.key === 'ArrowRight') move(1);
  };

  const visible = Array.from({ length: Math.min(3, photos.length) }, (_, i) => photos[(position + i) % photos.length]);
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <>
      <div role="group" aria-roledescription="carrusel" aria-label="Fotografías seleccionadas" onKeyDown={onKeyDown}>
        <div className="strip" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {visible.map((photo, slot) => (
            // key por posición: el botón enfocado no se desmonta al cambiar de foto
            <button key={slot} onClick={() => setSelected(photo)} aria-label={`Ampliar ${photo.alt}`}>
              <img src={photo.src} alt={photo.alt} />
            </button>
          ))}
        </div>
        <div className="controls">
          <span aria-live="polite">
            SELECTED FRAMES / {pad(position + 1)} — {pad(photos.length)}
          </span>
          <div>
            <button className="round-btn" aria-label="Anterior" onClick={() => move(-1)}>←</button>{' '}
            <button className="round-btn" aria-label="Siguiente" onClick={() => move(1)}>→</button>
          </div>
        </div>
      </div>
      <Lightbox photo={selected} onClose={() => setSelected(null)} />
    </>
  );
}
