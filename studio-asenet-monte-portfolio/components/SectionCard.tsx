
import type { ReactNode } from 'react'

interface SectionCardProps {
  number: string
  title: string
  description: string
  icon: ReactNode
  available?: boolean
  onClick?: () => void
}

export default function SectionCard({
  number,
  title,
  description,
  icon,
  available = false,
  onClick,
}: SectionCardProps) {
  return (
    <button
      type="button"
      className="studio-section-card"
      disabled={!available}
      onClick={onClick}
    >
      <div className="studio-card-top">
        <span className="studio-card-icon">{icon}</span>
        <span className="studio-card-number">{number}</span>
      </div>

      <div className="studio-card-content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <div className="studio-card-footer">
        <span>
          {available ? 'Administrar' : 'Próximamente'}
        </span>
        <span>↗</span>
      </div>
    </button>
  )
}
