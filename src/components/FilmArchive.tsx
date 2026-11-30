
import { useEffect, useRef, useState } from 'react';
import type { Photo } from '../content/portfolio';
import { develop } from '../lib/liquid';
import Lightbox from './Lightbox';
import Threads from './Threads';

function Print({
  photo,
  index,
  onOpen
}: {
  photo: Photo;
  index: number;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const card = ref.current;

    if (
      !card ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    const host = card.querySelector<HTMLElement>('.develop')!;
    const img = host.querySelector('img')!;

    let stop = () => {};
    let active = true;

    const reveal = () => {
      if (active && img.naturalWidth > 0) {
        stop = develop(host, img);
      }
    };

    card.classList.add('pending');

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          observer.disconnect();

          card.classList.remove('pending');
          card.classList.add('show');

          if (img.complete) {
            reveal();
          } else {
            img.addEventListener('load', reveal, {
              once: true
            });
          }
        }
      },
      { threshold: .12 }
    );

    observer.observe(card);

    return () => {
      active = false;
      observer.disconnect();
      img.removeEventListener('load', reveal);
      stop();
      card.classList.remove('pending', 'show');
    };
  }, [photo.src]);

  return (
    <figure className="photo" ref={ref}>
      <svg
        className="peg"
        viewBox="0 0 14 34"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="1"
          width="10"
          height="30"
          rx="2"
          fill="#c6a477"
        />
        <path
          d="M4 3v25M10 3v25"
          stroke="#ead3a5"
        />
        <path
          d="M2 13h10M2 16h10"
          stroke="#5d5147"
          strokeWidth="1.5"
        />
        <circle
          cx="7"
          cy="14.5"
          r="2.5"
          fill="none"
          stroke="#b6b0a4"
        />
      </svg>

      <div className="develop">
        <button
          onClick={onOpen}
          aria-label={`Ampliar ${photo.alt}`}
        >
          <img
  src={photo.src}
  alt={photo.alt}
  loading="lazy"
/>
        </button>
      </div>

      <figcaption>
        FIG. {String(index + 1).padStart(3, '0')} / ARCHIVO
      </figcaption>
    </figure>
  );
}

export default function FilmArchive({
  photos
}: {
  photos: Photo[];
}) {
  const gallery = useRef<HTMLDivElement>(null);

  const [selected, setSelected] =
    useState<Photo | null>(null);

  return (
    <>
      <div className="gallery" ref={gallery}>
        <Threads gallery={gallery} />

        {photos.map((photo, index) => (
          <Print
            key={photo.id}
            photo={photo}
            index={index}
            onOpen={() => setSelected(photo)}
          />
        ))}
      </div>

      <Lightbox
        photo={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
