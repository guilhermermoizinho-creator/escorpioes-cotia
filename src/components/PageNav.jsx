import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { navItem } from '../data/navigation.js'

/**
 * Atalhos para as próximas páginas relevantes.
 * `ids`: lista de ids da navegação.
 */
export default function PageNav({ ids, label = 'Continue por aqui' }) {
  const items = ids.map(navItem).filter(Boolean)
  if (!items.length) return null

  return (
    <nav className="page-nav" aria-label={label}>
      <span className="page-nav__label">{label}</span>
      {items.map(({ id, path, label: text, icon: Icon }) => (
        <Link key={id} to={path} className="btn btn--secondary btn--sm">
          <Icon size={15} strokeWidth={2.1} aria-hidden="true" />
          {text}
          <ArrowRight size={14} strokeWidth={2.4} aria-hidden="true" />
        </Link>
      ))}
    </nav>
  )
}
