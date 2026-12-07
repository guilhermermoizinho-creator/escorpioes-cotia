import { Menu, X } from 'lucide-react'

/** Barra superior clara que simula a moldura de uma janela do sistema. */
export default function TopBar({ title, menuOpen, onToggleMenu }) {
  return (
    <header className="topbar">
      <div className="topbar__dots" aria-hidden="true">
        <span className="topbar__dot" />
        <span className="topbar__dot" />
        <span className="topbar__dot" />
      </div>

      <button
        type="button"
        className="topbar__burger"
        onClick={onToggleMenu}
        aria-expanded={menuOpen}
        aria-controls="menu-lateral"
        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div className="topbar__title">
        <span>{title}</span>
      </div>

      <div className="topbar__spacer" aria-hidden="true" />
    </header>
  )
}
