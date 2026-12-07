# 🦂 Escorpiões em Cotia

Portal informativo sobre escorpiões em Cotia-SP: identificação das espécies, prevenção, o que
fazer ao encontrar um escorpião ou ser picado, onde buscar atendimento e um painel com os dados
de acidentes da região.

**🌐 Acesse o portal:** <https://guilhermermoizinho-creator.github.io/escorpioes-cotia/>

Construído em **React + Vite**, com CSS próprio baseado em tokens de design, ícones
[lucide-react](https://lucide.dev) e gráficos [Recharts](https://recharts.org).

---

## Páginas

| Rota | Página | O que tem |
| --- | --- | --- |
| `/` | Início | Atalhos para as situações mais comuns |
| `/conheca-os-escorpioes` | Conheça os escorpiões | Anatomia, **ilustrações das 3 espécies de importância em SP** (*T. serrulatus*, *T. bahiensis*, *T. stigmurus*), hábitos e abrigos |
| `/prevencao` | Prevenção | Cuidados em casa e no quintal |
| `/encontrei-um-escorpiao` | Encontrei um escorpião | Passo a passo e a quem avisar |
| `/fui-picado` | Fui picado: o que fazer? | Primeiros cuidados e sinais de alerta |
| `/atendimento-em-cotia` | Atendimento em Cotia | Rede de saúde, Vigilância Ambiental e contatos da Prefeitura |
| `/dados-de-cotia` | Dados de Cotia | Painel com filtros (SINAN, INMET e IBGE) |
| `/perguntas-frequentes` | Perguntas frequentes | Dúvidas comuns |
| `/fontes-e-atualizacao` | Fontes e atualização | Órgãos, referências, bases de dados e histórico de versões |

O roteamento usa `HashRouter` (endereços com `#/`), por isso o site funciona no GitHub Pages
e em qualquer servidor estático sem configuração extra.

---

## Fontes de dados

| Base | Uso no portal | Link |
| --- | --- | --- |
| **SINAN** — Notificações de acidente por escorpião (base GOLD de 22/10/2026) | Casos por ano, mês, perfil e gravidade | Ministério da Saúde |
| **INMET** — Estação automática A755 (Barueri/SP) | Temperatura, umidade e chuva diárias | Instituto Nacional de Meteorologia |
| **IBGE** — Censo Demográfico 2022 | População para as taxas por 100 mil habitantes | [Cidades e Estados](https://www.ibge.gov.br/cidades-e-estados) · [SIDRA tabela 9514](https://sidra.ibge.gov.br/tabela/9514) |

O painel usa **somente tabelas agregadas** (`src/data/painel.json`). Nenhum dado individual de
notificação está neste repositório.

---

## Como executar

Precisa do [Node.js](https://nodejs.org) 18 ou superior.

```bash
npm install
npm run dev        # abre em http://localhost:5173
```

Outros comandos:

| Comando | O que faz |
| --- | --- |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Serve o build local para conferência |
| `npm run build:standalone` | Gera um HTML de arquivo único que abre com dois cliques, sem servidor |
| `npm run check` | Renderiza todas as páginas fora do navegador e falha se alguma quebrar |

No Windows também dá para dar dois cliques em `iniciar.cmd`.

> Em rede corporativa com inspeção de TLS, o `npm install` pode falhar com
> `SELF_SIGNED_CERT_IN_CHAIN`. Nesse caso aponte `NODE_EXTRA_CA_CERTS` para a cadeia de
> certificados do Windows.

---

## Publicação (GitHub Pages)

Cada `push` na branch `main` dispara o workflow `.github/workflows/deploy.yml`, que roda
`npm run check`, faz o build e publica a pasta `dist/` no GitHub Pages. Se a verificação
falhar, o site no ar não é alterado.

---

## Estrutura do projeto

```
src/
├── components/            # componentes reutilizáveis de interface
│   ├── charts/            #   moldura, tooltip e tema dos gráficos
│   ├── illustrations/     #   ilustrações em SVG próprias (anatomia, habitat, espécies)
│   ├── Accordion.jsx      #   perguntas expansíveis (FAQ)
│   ├── Alert.jsx          #   avisos: info / warning / danger / success
│   ├── UnitCard.jsx       #   card de unidade de atendimento
│   └── ...
├── data/                  # conteúdo e dados, separados da interface
│   ├── atendimento.js     #   unidades, contatos da Prefeitura, canais e triagem
│   ├── escorpioes.js      #   espécies, características, hábitos e locais
│   ├── fontes.js          #   órgãos, referências, bases e histórico
│   ├── navigation.js      #   fonte única da navegação e das rotas
│   ├── painel.json        #   tabelas agregadas do painel de dados
│   └── ...
├── layouts/               # janela, barra superior e menu lateral
├── pages/                 # uma página por item do menu
├── styles/                # tokens, base, layout, componentes e modal
├── App.jsx                # roteamento
└── main.jsx               # ponto de entrada
```

Para adicionar, remover ou reordenar itens do menu, edite apenas `src/data/navigation.js`.

---

## Dados ainda pendentes

O portal **não inventa telefone, endereço, horário nem estatística**. O que não foi confirmado
aparece na tela como *"A confirmar com a fonte oficial"*. A lista atualizada fica na página
**Fontes e atualização** (`pendencias` em `src/data/fontes.js`); os principais:

- Hospital Regional de Cotia: endereço, telefone, horário e disponibilidade do soro;
- horário de atendimento da Vigilância Ambiental;
- número do CIATox da região.

Para publicar um dado novo, preencha o campo em `src/data/atendimento.js` e marque
`verificado: true`.

---

## Design e acessibilidade

- Paleta em `src/styles/tokens.css` (verde institucional, vermelho só para emergência); cores
  dos gráficos validadas para deficiência de visão de cores, sempre com legenda e tabela
  equivalente.
- Menu lateral vira gaveta no celular (≤ 860px).
- Marcação semântica, link "Ir para o conteúdo", foco visível, acordeão e modal acessíveis,
  ilustrações SVG com `<title>`, e respeito a `prefers-reduced-motion`.

---

## Aviso

Conteúdo de caráter educativo e preventivo. Não substitui a avaliação de profissionais de saúde
nem as orientações oficiais dos órgãos competentes. Em caso de picada: **SAMU 192**.
