
import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

interface FilmFrameProps {
  number: string
  title: string
  description: string
  image: string
  icon: ReactNode
  available?: boolean
  onClick?: () => void
}

export default function FilmFrame({
  number,
  title,
  description,
  image,
  icon,
  available = false,
  onClick,
}: FilmFrameProps) {
  return (
    <article className="film-frame">

      <div className="film-frame-label">
        <span>{number}A</span>
        <span>EXP. {number}</span>
        <span>▸</span>
      </div>

      <button
        type="button"
        className="film-frame-button"
        disabled={!available}
        onClick={onClick}
      >
        <div className="film-frame-image">
         <img
  src={image}
  alt={title}
  loading="lazy"
  onError={() => {
    console.error('Error al cargar:', image)
  }}
/>
          <div className="film-frame-grain" />

          <span className="film-frame-index">
            {number}
          </span>
        </div>

        <div className="film-frame-content">

          <div className="film-frame-heading">
            <span className="film-frame-icon">
              {icon}
            </span>

            <ArrowUpRight size={19} strokeWidth={1.4} />
          </div>

          <h3>{title}</h3>
          <p>{description}</p>

          <span className="film-frame-status">
            {available ? 'Administrar' : 'Próximamente'}
          </span>

        </div>
      </button>

      <div className="film-frame-bottom">
        <span>AM — 400</span>
        <span>{number}</span>
      </div>

    </article>
  )
}
