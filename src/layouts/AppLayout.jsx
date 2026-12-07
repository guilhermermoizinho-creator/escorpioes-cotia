import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import Sidebar from './Sidebar.jsx'
import TopBar from './TopBar.jsx'
import { navigation } from '../data/navigation.js'

/**
 * Casca do aplicativo: janela do sistema + barra superior + menu lateral
 * + área de conteúdo. O menu vira gaveta retrátil em telas pequenas.
 */
export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const contentRef = useRef(null)

  const current =
    navigation.find((item) => item.path === location.pathname) ?? null

  // Fecha a gaveta e volta ao topo a cada troca de página.
  useEffect(() => {
    setMenuOpen(false)
    contentRef.current?.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  // Título do documento acompanha a página atual.
  useEffect(() => {
    document.title = current
      ? `${current.label} — Escorpiões em Cotia`
      : 'Escorpiões em Cotia — Portal Informativo'
  }, [current])

  // Esc fecha a gaveta; trava o scroll do corpo enquanto aberta.
  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>

      <div className="window">
        <TopBar
          title={current?.label ?? 'Escorpiões em Cotia'}
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((open) => !open)}
        />

        <div className="window__body">
          {menuOpen && (
            <div
              className="sidebar-overlay"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
          )}

          <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

          <main className="content" id="conteudo" ref={contentRef} tabIndex={-1}>
            <div className="content__inner" key={location.pathname}>
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
