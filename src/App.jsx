import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import AppLayout from './layouts/AppLayout.jsx'
import Home from './pages/Home.jsx'
import Conheca from './pages/Conheca.jsx'
import Prevencao from './pages/Prevencao.jsx'
import Encontrei from './pages/Encontrei.jsx'
import Picada from './pages/Picada.jsx'
import Atendimento from './pages/Atendimento.jsx'
import Faq from './pages/Faq.jsx'
import Fontes from './pages/Fontes.jsx'
import NotFound from './pages/NotFound.jsx'

import { pathOf } from './data/navigation.js'

// O painel carrega a biblioteca de gráficos; fica em um pacote à parte
// para não pesar no carregamento inicial das demais páginas.
const Dados = lazy(() => import('./pages/Dados.jsx'))

function CarregandoPainel() {
  return (
    <p className="loading" role="status">
      Carregando painel…
    </p>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={pathOf('inicio')} element={<Home />} />
        <Route path={pathOf('conheca')} element={<Conheca />} />
        <Route path={pathOf('prevencao')} element={<Prevencao />} />
        <Route path={pathOf('encontrei')} element={<Encontrei />} />
        <Route path={pathOf('picada')} element={<Picada />} />
        <Route path={pathOf('atendimento')} element={<Atendimento />} />
        <Route
          path={pathOf('dados')}
          element={
            <Suspense fallback={<CarregandoPainel />}>
              <Dados />
            </Suspense>
          }
        />
        <Route path={pathOf('faq')} element={<Faq />} />
        <Route path={pathOf('fontes')} element={<Fontes />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
