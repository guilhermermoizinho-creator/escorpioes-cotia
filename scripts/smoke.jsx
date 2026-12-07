/**
 * Teste de fumaça: renderiza cada página fora do navegador e falha
 * se alguma delas lançar erro. Executado via `npm run check`.
 */
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'

import Home from '../src/pages/Home.jsx'
import Conheca from '../src/pages/Conheca.jsx'
import Prevencao from '../src/pages/Prevencao.jsx'
import Encontrei from '../src/pages/Encontrei.jsx'
import Picada from '../src/pages/Picada.jsx'
import Atendimento from '../src/pages/Atendimento.jsx'
import Dados from '../src/pages/Dados.jsx'
import Faq from '../src/pages/Faq.jsx'
import Fontes from '../src/pages/Fontes.jsx'
import NotFound from '../src/pages/NotFound.jsx'
import { navigation } from '../src/data/navigation.js'

const paginas = [
  ['Início', Home],
  ['Conheça os escorpiões', Conheca],
  ['Prevenção', Prevencao],
  ['Encontrei um escorpião', Encontrei],
  ['Fui picado', Picada],
  ['Atendimento em Cotia', Atendimento],
  ['Dados de Cotia', Dados],
  ['Perguntas frequentes', Faq],
  ['Fontes e atualização', Fontes],
  ['Página não encontrada', NotFound],
]

let falhas = 0
const htmls = []

for (const [nome, Pagina] of paginas) {
  try {
    const html = renderToString(
      <MemoryRouter>
        <Pagina />
      </MemoryRouter>,
    )
    htmls.push(html)
    console.log(`  ok    ${nome.padEnd(26)} ${String(html.length).padStart(6)} bytes`)
  } catch (erro) {
    falhas += 1
    console.error(`  FALHA ${nome}: ${erro.message}`)
  }
}

// Verifica se todas as rotas do menu aparecem como destino em algum link.
const todoHtml = htmls.join('')
const semLink = navigation
  .filter((item) => item.path !== '/')
  .filter((item) => !todoHtml.includes(`href="${item.path}"`))

console.log('')
if (semLink.length) {
  console.log(`  aviso: rotas sem link interno: ${semLink.map((i) => i.path).join(', ')}`)
}

if (falhas) {
  console.error(`\n${falhas} página(s) com erro.`)
  process.exit(1)
}

console.log(`${paginas.length} páginas renderizadas sem erro.`)
