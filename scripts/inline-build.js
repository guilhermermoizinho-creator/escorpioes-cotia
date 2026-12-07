/**
 * Junta o resultado de `vite build --config vite.config.standalone.js`
 * em um único arquivo .html, com CSS e JS embutidos.
 *
 * Resultado: um arquivo que qualquer pessoa abre com dois cliques,
 * sem Node, sem servidor e sem internet.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(raiz, 'dist-standalone')
// Salva na pasta 3-Site-HTML (uma acima do código-fonte), ao lado do LEIA-ME.
const saida = path.join(raiz, '..', 'Portal-Escorpioes-Cotia.html')

if (!fs.existsSync(dist)) {
  console.error('Rode antes: npm run build:standalone')
  process.exit(1)
}

let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const css = fs.readFileSync(path.join(dist, 'app.css'), 'utf8')
const js = fs.readFileSync(path.join(dist, 'app.js'), 'utf8')

// Remove as referências externas e embute o conteúdo.
//
// IMPORTANTE: o segundo argumento de String.replace precisa ser uma FUNÇÃO.
// Com uma string, sequências como `$&`, `$'` e `` $` `` são interpretadas como
// referências ao trecho casado — e o bundle minificado do React/Recharts contém
// essas sequências, o que corrompe o JavaScript e quebra a página.
const seguro = (conteudo) => () => conteudo

// `</script>` dentro do bundle encerraria a tag antes da hora; escapamos a barra.
const jsSeguro = js.replace(/<\/script>/gi, () => '<\\/script>')

html = html
  .replace(/\s*<link rel="stylesheet"[^>]*>/g, '')
  .replace(/\s*<script[^>]*src="[^"]*app\.js"[^>]*><\/script>/g, '')
  .replace('</head>', seguro(`  <style>\n${css}\n  </style>\n  </head>`))
  .replace('</body>', seguro(`  <script>\n${jsSeguro}\n  </script>\n  </body>`))

fs.writeFileSync(saida, html, 'utf8')

const kb = Math.round(fs.statSync(saida).size / 1024)
console.log(`OK -> ${saida}  (${kb} KB, arquivo único)`)
