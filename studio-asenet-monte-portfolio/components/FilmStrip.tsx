
import { useRef } from 'react'
import {useRouter} from 'sanity/router'

import {
  Camera,
  Clapperboard,
  Feather,
  UserRound,
  Mail,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

import FilmFrame from './FilmFrame'
import '../styles/filmstrip.css'
import photographyFrame from '../assets/frames/frame-05.jpg'
import writingFrame from  '../assets/frames/writing.avif'
const frames = [
   {
    number: '01',
    title: 'Fotografía',
    description: 'Miradas, instantes y exploraciones visuales.',
    image: photographyFrame,
    icon: <Camera />,
  },
  {
    number: '02',
    title: 'Proyectos',
    description: 'Ideas, procesos y piezas audiovisuales.',
    image: '/static/frames/projects.webp',
    icon: <Clapperboard />,
  },
  {
    number: '03',
    title: 'Escritura',
    description: 'Un espacio para el pensamiento y las palabras.',
    image: writingFrame,
    icon: <Feather />,
  },
  {
    number: '04',
    title: 'Sobre mí',
    description: 'Identidad, formación y trayectoria.',
    image: '/static/frames/about.webp',
    icon: <UserRound />,
  },
  {
    number: '05',
    title: 'Contacto',
    description: 'Correspondencia y conexiones profesionales.',
    image: '/static/frames/contact.webp',
    icon: <Mail />,
  },
]

export default function FilmStrip() {
  const router = useRouter()
  const trackRef = useRef<HTMLDivElement>(null)

  function moveFilm(direction: number) {
    const track = trackRef.current

    if (!track) return

    const frame = track.querySelector('.film-frame')

    const distance = frame
      ? frame.getBoundingClientRect().width + 16
      : 320

    track.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches ? 'instant' : 'smooth',
    })
  }

  return (
    <section className="film-section">

      <header className="film-section-header">
        <div>
            <span className="film-eyebrow">
            01 / EL CUARTO OSCURO
            </span>

            <h2>
            Tu universo
            <em>creativo.</em>
            </h2>

          <p>
            Cada fotograma, una forma distinta de crear.
          </p>
        </div>

        <div className="film-controls">
          <button
            type="button"
            aria-label="Fotograma anterior"
            onClick={() => moveFilm(-1)}
          >
            <ChevronLeft size={22} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            aria-label="Siguiente fotograma"
            onClick={() => moveFilm(1)}
          >
            <ChevronRight size={22} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <div className="film-reel">

        <div className="film-perforations" />

        <div className="film-stock-label">
          <span>ASENET MONTE — CREATIVE FILM</span>
          <span>35 MM / 400 ISO</span>
        </div>

        <div
          className="film-track"
          ref={trackRef}
          tabIndex={0}
          aria-label="Secciones del estudio creativo"
        >
          {frames.map((frame) => (
            <FilmFrame
              key={frame.number}
              {...frame}
              available={frame.number === '01'}
              onClick={frame.number === '01' ? () => router.navigateUrl({path: '/fotografia'}) : undefined}
            />
          ))}
        </div>

        <div className="film-stock-label film-stock-bottom">
          <span>AM 2026 ▸</span>
          <span>01 — 05 EXPOSURES</span>
        </div>

        <div className="film-perforations" />

      </div>

      <footer className="film-caption">
        <span>Una película en constante construcción.</span>
        <span>01 — 05 / 35 MM</span>
      </footer>

    </section>
  )
}
