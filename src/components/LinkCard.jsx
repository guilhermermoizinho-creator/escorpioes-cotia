import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * Card clicável que leva a outra página do portal.
 * `variant` aceita "default" ou "danger" (ênfase de emergência).
 */
export default function LinkCard({
  to,
  icon: Icon,
  title,
  text,
  cue = 'Acessar',
  variant = 'default',
}) {
  return (
    <Link to={to} className={`link-card${variant === 'danger' ? ' link-card--danger' : ''}`}>
      {Icon && (
        <span className="link-card__icon" aria-hidden="true">
          <Icon size={18} strokeWidth={2.1} />
        </span>
      )}
      <span className="link-card__title">{title}</span>
      <span className="link-card__text">{text}</span>
      <span className="link-card__cue">
        {cue}
        <ArrowRight size={15} strokeWidth={2.4} aria-hidden="true" />
      </span>
    </Link>
  )
}
