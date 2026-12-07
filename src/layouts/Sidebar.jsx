import { NavLink, Link } from 'react-router-dom'
import { X } from 'lucide-react'

import ScorpionMark from '../components/illustrations/ScorpionMark.jsx'
import { navigation } from '../data/navigation.js'
import { ULTIMA_ATUALIZACAO } from '../data/fontes.js'

/** Menu lateral fixo no desktop e retrátil no celular. */
export default function Sidebar({ open, onClose }) {
  return (
    <nav
      id="menu-lateral"
      className={`sidebar${open ? ' is-open' : ''}`}
      aria-label="Navegação principal"
    >
      <button
        type="button"
        className="sidebar__close"
        onClick={onClose}
        aria-label="Fechar menu"
      >
        <X size={19} />
      </button>

      <Link to="/" className="sidebar__brand">
        <span className="sidebar__brand-mark">
          <ScorpionMark size={19} />
        </span>
        Escorpiões em Cotia
      </Link>

      <div className="sidebar__nav">
        {navigation.map(({ id, path, label, icon: Icon }) => (
          <NavLink
            key={id}
            to={path}
            end={path === '/'}
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
          >
            <Icon className="nav-link__icon" size={17} strokeWidth={2} aria-hidden="true" />
            <span className="nav-link__label">{label}</span>
          </NavLink>
        ))}
      </div>

      <div className="sidebar__footer">
        <strong>Portal informativo</strong>
        Conteúdo educativo. Não substitui avaliação médica.
        <br />
        Atualizado em {ULTIMA_ATUALIZACAO}.
      </div>
    </nav>
  )
}
