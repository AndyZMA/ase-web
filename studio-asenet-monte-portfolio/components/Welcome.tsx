
import { ArrowUpRight } from 'lucide-react'

export default function Welcome() {
  return (
    <header className="studio-welcome">

      <div className="studio-welcome-content">

        <span className="studio-eyebrow">
          ESTUDIO DIGITAL / ARCHIVO DE AUTOR
        </span>

        <h1>
          Bienvenida,
          <br />
          <em>Asenet.</em>
        </h1>

        <p className="studio-subtitle">
          Un archivo en constante construcción.
        </p>

        <p className="studio-description">
          Administra tu archivo fotográfico, tus proyectos
          y tus reflexiones desde un mismo espacio.
        </p>

        <a
          className="studio-portfolio-link"
          href="https://asenet-monte-portfolio.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver mi portafolio
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </a>

      </div>

      <aside
        className="studio-birthday-note"
        aria-label="Dedicatoria de cumpleaños"
      >

        <h2 className="studio-note-heading">
          Para ti,
        </h2>

        <p>
          Este es un espacio construido con amor y detalle
          para lo que miras, piensas y creas.
        </p>

        <p>
          Espero que te guste, pero que sobre todo sea de
          mucha utilidad. Confío en ti y estoy seguro de
          que lograrás cosas geniales.
        </p>

        <p className="studio-note-ending">
          Feliz cumpleaños.
        </p>

      </aside>

    </header>
  )
}
