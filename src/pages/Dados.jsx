import { useMemo, useState } from 'react'
import {
  Activity,
  BarChart3,
  BookOpenCheck,
  CalendarRange,
  Clock,
  CloudRain,
  Hand,
  Map as MapIcon,
  Percent,
  Syringe,
  TrendingUp,
  Users,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import Alert from '../components/Alert.jsx'
import PageHeader from '../components/PageHeader.jsx'
import PageNav from '../components/PageNav.jsx'
import Section from '../components/Section.jsx'
import StatCard from '../components/StatCard.jsx'
import ChartCard from '../components/charts/ChartCard.jsx'
import ChartTooltip from '../components/charts/ChartTooltip.jsx'
import { axisProps, chartColors, gridProps } from '../components/charts/chartTheme.js'
import { ULTIMA_ATUALIZACAO } from '../data/fontes.js'
import PAINEL from '../data/painel.json'

/* Painel "Dados de Cotia" — versão embutida no portal do dashboard em Streamlit
   (dashboard-streamlit/app.py). Mesmos recortes, filtros, gráficos e regras, lidos
   das tabelas agregadas exportadas para src/data/painel.json (exportar_portal.py).
   Funciona dentro do HTML, sem Python e sem servidor. */

const VERDE = chartColors.brand
const LARANJA = chartColors.series2
const CINZA = '#b4bdb6'
const SEM = 'Sem informação'
const ANO_PARCIAL = 2026
const MINIMO_CASOS = 20
const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
const FAIXAS_TEMP = ['Até 16 °C', '16 a 19 °C', '19 a 22 °C', '22 a 25 °C', 'Acima de 25 °C']
const FAIXAS = ['0 a 11 anos', '12 a 17 anos', '18 a 39 anos', '40 a 59 anos', '60 anos ou mais']
const GRUPOS = ['Todas', 'Crianças (0 a 11)', 'Adolescentes (12 a 17)', 'Adultos (18 a 59)', 'Idosos (60 ou mais)']
const semAnimacao = { isAnimationActive: false }
const cursor = { fill: 'rgba(42,107,67,0.06)' }

const { listas: L, meta: META } = PAINEL
const ix = (lista, v) => L[lista].indexOf(v)
const ANOS = [...new Set(PAINEL.linhas.map((r) => r[1]))].sort((a, b) => a - b)

const nf = (dec) =>
  new Intl.NumberFormat('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec })
const num = (v, dec = 0) => nf(dec).format(v)
const pct = (parte, total, dec = 0) => (total ? `${num((100 * parte) / total, dec)}%` : '—')
const r2 = (v) => Math.round(v * 100) / 100
const tick = (v) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(v)

/* ------------------------------------------------------------------ gráficos */
function Vertical({ data, dataKey = 'valor', cat = 'categoria', nome = 'Pessoas picadas', dec = 0, sufixo = '', altura = 270, rotulos = true }) {
  return (
    <ResponsiveContainer width="100%" height={altura}>
      <BarChart data={data} margin={{ top: 20, right: 8, bottom: 4, left: -14 }} barCategoryGap="22%">
        <CartesianGrid {...gridProps} />
        <XAxis dataKey={cat} {...axisProps} interval={0} />
        <YAxis {...axisProps} tickFormatter={tick} />
        <Tooltip cursor={cursor} content={<ChartTooltip suffix={sufixo} />} />
        <Bar dataKey={dataKey} name={nome} radius={[4, 4, 0, 0]} maxBarSize={44} {...semAnimacao}>
          {data.map((d) => (
            <Cell key={d[cat]} fill={d.cor ?? VERDE} />
          ))}
          {rotulos && (
            <LabelList dataKey={dataKey} position="top" fontSize={11} fill={chartColors.ink} formatter={(v) => num(v, dec) + sufixo} />
          )}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

function Horizontal({ data, dataKey = 'valor', cat = 'categoria', nome = 'Pessoas picadas', dec = 0, sufixo = '', largura = 150 }) {
  return (
    <ResponsiveContainer width="100%" height={Math.max(120, 32 * data.length + 30)}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 44, bottom: 4, left: 4 }} barCategoryGap="22%">
        <CartesianGrid {...gridProps} vertical horizontal={false} />
        <XAxis type="number" {...axisProps} tickFormatter={tick} />
        <YAxis type="category" dataKey={cat} width={largura} {...axisProps} tick={{ ...axisProps.tick, fontSize: 11.5 }} interval={0} />
        <Tooltip cursor={cursor} content={<ChartTooltip suffix={sufixo} />} />
        <Bar dataKey={dataKey} name={nome} radius={[0, 4, 4, 0]} maxBarSize={20} {...semAnimacao}>
          {data.map((d) => (
            <Cell key={d[cat]} fill={d.cor ?? VERDE} />
          ))}
          <LabelList dataKey={dataKey} position="right" fontSize={11} fill={chartColors.ink} formatter={(v) => num(v, dec) + sufixo} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

function Empilhado({ data, series, cat = 'categoria', largura = 150, sufixo = '', dominio }) {
  return (
    <ResponsiveContainer width="100%" height={Math.max(150, 44 * data.length + 30)}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, bottom: 4, left: 4 }} barCategoryGap="24%">
        <CartesianGrid {...gridProps} vertical horizontal={false} />
        <XAxis type="number" {...axisProps} domain={dominio} tickFormatter={(v) => num(v) + sufixo} />
        <YAxis type="category" dataKey={cat} width={largura} {...axisProps} tick={{ ...axisProps.tick, fontSize: 11.5 }} interval={0} />
        <Tooltip cursor={cursor} content={<ChartTooltip suffix={sufixo} />} />
        {series.map((s) => (
          <Bar key={s.key} dataKey={s.key} name={s.nome} stackId="t" fill={s.cor} stroke="#fff" strokeWidth={1} maxBarSize={28} {...semAnimacao} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}

/** Card de gráfico com leitura, fonte e tabela acessível (como o bloco() do Streamlit). */
function Bloco({ titulo, leitura, legenda, fonte, nota, tabela, children }) {
  return (
    <ChartCard title={titulo} subtitle={leitura} legend={legenda}>
      {children}
      <p className="pf-fonte">
        {fonte}
        {nota && ` · ${nota}`}
      </p>
      {tabela && (
        <details className="pf-tabela">
          <summary>Ver os dados em tabela</summary>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  {tabela.colunas.map((c, i) => (
                    <th key={c} scope="col" className={i ? 'num' : undefined}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tabela.linhas.map((l) => (
                  <tr key={l[0]}>
                    {l.map((v, i) =>
                      i ? (
                        <td key={i} className="num">
                          {v}
                        </td>
                      ) : (
                        <th key={i} scope="row" style={{ fontWeight: 600 }}>
                          {v}
                        </th>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </ChartCard>
  )
}

const tab = (colunas, data, campos) => ({
  colunas,
  linhas: data.map((d) => campos.map((c) => (typeof c === 'function' ? c(d) : d[c]))),
})

/* ------------------------------------------------------------------ página */
export default function Dados() {
  const [rec, setRec] = useState('cotia')
  const [a0, setA0] = useState(ANOS[0])
  const [a1, setA1] = useState(ANO_PARCIAL - 1)
  const [sexo, setSexo] = useState('Todos')
  const [grupo, setGrupo] = useState('Todas')

  const COTIA = rec === 'cotia'
  const FILTRADO = sexo !== 'Todos' || grupo !== 'Todas'
  const periodo = a0 !== a1 ? `${a0}–${a1}` : String(a0)
  const parcial = a1 === ANO_PARCIAL ? ' (2026 até 01/09)' : ''
  const RECORTE = COTIA ? 'moradores de Cotia' : '13 municípios, por residência'
  const T = (t) => (COTIA ? t : `${t} · 13 municípios, por residência`)

  const v = useMemo(() => {
    const ri = ix('recorte', rec)
    const si = sexo === 'Todos' ? -1 : ix('sexo', sexo)
    const gi = grupo === 'Todas' ? -1 : ix('grupo_idade', grupo)
    const passa = (r) => r[0] === ri && r[1] >= a0 && r[1] <= a1 && (si < 0 || r[2] === si) && (gi < 0 || r[3] === gi)
    const sel = PAINEL.linhas.filter(passa)
    const anosComp = []
    for (let a = a0; a <= a1; a++) if (a < ANO_PARCIAL) anosComp.push(a)
    const selComp = sel.filter((r) => r[1] < ANO_PARCIAL)

    const serie = (nome, rows = sel) => {
      const ii = ix('indicador', nome)
      const m = new Map()
      for (const r of rows) {
        if (r[4] !== ii) continue
        const c = L.categoria[r[5]]
        const o = m.get(c) ?? { categoria: c, ordem: r[6], casos: 0 }
        o.casos += r[7]
        m.set(c, o)
      }
      return [...m.values()].sort((x, y) => x.ordem - y.ordem || y.casos - x.casos)
    }
    const mapa = (s) => Object.fromEntries(s.map((d) => [d.categoria, d.casos]))
    const total = serie('sexo').reduce((s, d) => s + d.casos, 0)

    // faixa de temperatura
    const dias = new Map()
    for (const [ano, f, d] of PAINEL.faixa_dias) if (ano >= a0 && ano <= a1) dias.set(f, (dias.get(f) ?? 0) + d)
    const casosF = new Map()
    for (const r of PAINEL.faixa_casos) if (passa(r)) casosF.set(r[4], (casosF.get(r[4]) ?? 0) + r[5])
    const fator = COTIA ? 100 : 1
    const faixaTemp = FAIXAS_TEMP.map((nome) => {
      const f = PAINEL.faixas_temp.indexOf(nome)
      const d = dias.get(f) ?? 0
      const c = casosF.get(f) ?? 0
      return { categoria: nome, dias: d, casos: c, valor: d ? r2((fator * c) / d) : 0 }
    }).filter((x) => x.dias > 0)

    // temperatura média por mês
    const tm = new Map()
    for (const [, ano, mes, t] of PAINEL.clima) {
      if (ano < a0 || ano > a1 || t === null) continue
      const o = tm.get(mes) ?? { s: 0, n: 0 }
      o.s += t
      o.n += 1
      tm.set(mes, o)
    }
    const tempMes = MESES.map((m, i) => ({ categoria: m, valor: tm.get(i + 1) ? Math.round((tm.get(i + 1).s / tm.get(i + 1).n) * 10) / 10 : null }))

    return { sel, selComp, anosComp, serie, mapa, total, faixaTemp, tempMes }
  }, [rec, a0, a1, sexo, grupo, COTIA])

  const { serie, mapa, total, anosComp, selComp, sel } = v
  const FONTE = `Fonte: SINAN, base ${META.versao_base} (Equipes 1 e 2) · Recorte: ${RECORTE} · Período: ${periodo}${parcial} · Unidade: pessoas picadas (casos notificados)`
  const FONTE_COMP = anosComp.length
    ? FONTE.replace(`Período: ${periodo}${parcial}`, `Período: ${anosComp[0]}–${anosComp.at(-1)} (só anos completos)`)
    : FONTE
  const FONTE_CLIMA = `Fonte: SINAN e INMET (estação A755, Barueri) · Recorte: ${RECORTE} · Período: ${periodo}${a1 === ANO_PARCIAL ? ' (clima até 31/08/2026)' : ''}`
  const FONTE_TAXA = `Fonte: SINAN, base ${META.versao_base}; população: IBGE, Censo 2022 · Período: 2016–2025`

  const filtros = (
    <div className="card pf-filtros-card">
      <div className="pf-filtros">
        <fieldset className="pf-campo pf-campo--recorte">
          <legend className="pf-rotulo">Onde a pessoa picada mora</legend>
          <div className="pf-seg">
            {[
              ['cotia', `Moradores de Cotia (${num(META.recortes.cotia.casos)} casos)`],
              ['regiao', `13 municípios, por residência (${num(META.recortes.regiao.casos)} casos)`],
            ].map(([id, rot]) => (
              <label className="pf-seg__op" key={id}>
                <input type="radio" name="recorte" value={id} checked={rec === id} onChange={() => setRec(id)} />
                <span>{rot}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="pf-campo">
          <span className="pf-rotulo">De</span>
          <select value={a0} onChange={(e) => { const x = +e.target.value; setA0(x); if (x > a1) setA1(x) }}>
            {ANOS.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </label>
        <label className="pf-campo">
          <span className="pf-rotulo">Até</span>
          <select value={a1} onChange={(e) => { const x = +e.target.value; setA1(x); if (x < a0) setA0(x) }}>
            {ANOS.map((a) => <option key={a} value={a}>{a === ANO_PARCIAL ? `${a} (até 01/09)` : a}</option>)}
          </select>
        </label>
        <label className="pf-campo">
          <span className="pf-rotulo">Sexo da vítima</span>
          <select value={sexo} onChange={(e) => setSexo(e.target.value)}>
            {['Todos', 'Feminino', 'Masculino'].map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="pf-campo">
          <span className="pf-rotulo">Faixa etária</span>
          <select value={grupo} onChange={(e) => setGrupo(e.target.value)}>
            {GRUPOS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <div className="pf-campo pf-campo--btn">
          <button type="button" className="btn btn--ghost" onClick={() => { setRec('cotia'); setA0(ANOS[0]); setA1(ANO_PARCIAL - 1); setSexo('Todos'); setGrupo('Todas') }}>
            Limpar filtros
          </button>
        </div>
      </div>
    </div>
  )

  const cabecalho = (
    <PageHeader
      eyebrow="Painel de acompanhamento"
      icon={BarChart3}
      title="Dados de Cotia"
      lead="Pessoas picadas por escorpião, contadas pelos casos notificados no SINAN de 2016 a 01/09/2026: a época do ano, o clima, as taxas por 100 mil habitantes, o tempo até o atendimento, o uso de soro e quem é picado. Use os filtros para escolher o recorte, o período e o perfil das vítimas."
    />
  )

  if (total === 0 || (FILTRADO && total < MINIMO_CASOS)) {
    return (
      <>
        {cabecalho}
        {filtros}
        {total === 0 ? (
          <Alert variant="warning" title="Sem casos">Não há casos registrados com esses filtros.</Alert>
        ) : (
          <Alert variant="warning" title="Poucos casos para exibir">
            Esse cruzamento tem {num(total)} {total === 1 ? 'caso' : 'casos'}, menos de {MINIMO_CASOS}. Para
            proteger a privacidade das vítimas e evitar conclusões a partir de pouquíssimos casos, os
            gráficos não são exibidos. Amplie o período, troque para{' '}
            <strong>13 municípios, por residência</strong> ou remova um dos filtros.
          </Alert>
        )}
        <PageNav ids={['fontes', 'atendimento', 'prevencao']} />
      </>
    )
  }

  /* ---------------- indicadores */
  const estC = mapa(serie('estacao', selComp))
  const totComp = Object.values(estC).reduce((s, x) => s + x, 0)
  const quente = (estC['Primavera'] ?? 0) + (estC['Verão'] ?? 0)
  const tempo = mapa(serie('tempo_atendimento'))
  const comTempo = total - (tempo[SEM] ?? 0)
  const ate3 = (tempo['0 a 1h'] ?? 0) + (tempo['1 a 3h'] ?? 0)
  const taxas = [...PAINEL.taxas].sort((x, y) => y.taxa - x.taxa)
  const txCotia = taxas.find((t) => t.municipio === 'Cotia')
  const posCotia = taxas.indexOf(txCotia) + 1
  const conj = META.incidencia_conjunto
  const cinzaSem = (d) => ({ ...d, cor: d.categoria === SEM ? CINZA : undefined })
  const semNoFim = (s) => [...s.filter((d) => d.categoria !== SEM), ...s.filter((d) => d.categoria === SEM)]

  /* ---------------- sazonalidade */
  const nAnos = anosComp.length
  const mesM = mapa(serie('mes', selComp))
  const porMes = MESES.map((m) => ({ categoria: m, casos: mesM[m] ?? 0, valor: nAnos ? r2((mesM[m] ?? 0) / nAnos) : 0 }))
  const topMes = porMes.reduce((a, b) => (b.valor > a.valor ? b : a), porMes[0])
  const decMes = Math.max(...porMes.map((d) => d.valor)) >= 5 ? 1 : 2
  const porEstacao = serie('estacao', selComp).map((d) => ({ ...d, valor: r2((100 * d.casos) / (totComp || 1)) }))

  /* ---------------- anos */
  const ii = ix('indicador', 'sexo')
  const anoMap = new Map()
  for (const r of sel) if (r[4] === ii) anoMap.set(r[1], (anoMap.get(r[1]) ?? 0) + r[7])
  const porAno = [...anoMap].sort((a, b) => a[0] - b[0]).map(([a, c]) => ({ categoria: String(a), valor: c, cor: a === ANO_PARCIAL ? CINZA : undefined }))
  const anosC = porAno.filter((d) => +d.categoria < ANO_PARCIAL)
  const pico = anosC.length ? anosC.reduce((a, b) => (b.valor > a.valor ? b : a)) : porAno[0]
  let leitAno = `O ano completo com mais casos foi ${pico.categoria} (${num(pico.valor)}).`
  if (anosC.length >= 2) {
    leitAno = `De ${anosC[0].categoria} a ${anosC.at(-1).categoria}, as notificações passaram de ${num(anosC[0].valor)} para ${num(anosC.at(-1).valor)}. ${leitAno} Mais notificações podem refletir mudanças no registro e no acesso ao atendimento, não só mais escorpiões.`
  }

  /* ---------------- clima */
  const cr = Object.fromEntries(PAINEL.correlacoes.filter((c) => c.recorte === rec).map((c) => [c.variavel, c]))
  const unid = COTIA ? 'a cada 100 dias' : 'por dia'
  const fx = v.faixaTemp
  const climaMes = MESES.map((m, i) => ({ categoria: m, picadas: nAnos ? porMes[i].valor : null, temp: v.tempMes[i].valor }))
  const minMes = porMes.reduce((a, b) => (b.valor < a.valor ? b : a), porMes[0])
  const comTemp = v.tempMes.filter((d) => d.valor !== null)
  const tQuente = comTemp.reduce((a, b) => (b.valor > a.valor ? b : a), comTemp[0] ?? v.tempMes[0])
  const tFrio = comTemp.reduce((a, b) => (b.valor < a.valor ? b : a), comTemp[0] ?? v.tempMes[0])

  /* ---------------- onde */
  const ro = serie('residencia_ocorrencia').map((d) => {
    const [grupoM, sit] = d.categoria.split('|')
    return { grupoM, sit, casos: d.casos }
  })
  const SIT = ['Picado no município onde mora', 'Picado em outro município']
  const roMap = new Map()
  for (const d of ro) {
    const o = roMap.get(d.grupoM) ?? { categoria: d.grupoM, mesmo: 0, outro: 0, total: 0 }
    o[d.sit === SIT[0] ? 'mesmo' : 'outro'] += d.casos
    o.total += d.casos
    roMap.set(d.grupoM, o)
  }
  const roDados = [...roMap.values()].sort((a, b) => b.total - a.total).slice(0, 8)
  const fora = ro.filter((d) => d.sit === SIT[1]).reduce((s, d) => s + d.casos, 0)

  /* ---------------- soro */
  const cs = serie('classificacao_soro').map((d) => {
    const [c, s] = d.categoria.split('|')
    return { c, s, casos: d.casos }
  })
  const soro = ['Leve', 'Moderado', 'Grave']
    .map((c) => {
      const lin = cs.filter((d) => d.c === c)
      const n = lin.reduce((s, d) => s + d.casos, 0)
      const p = (s) => (n ? r2((100 * lin.filter((d) => d.s === s).reduce((a, d) => a + d.casos, 0)) / n) : 0)
      return { categoria: `${c} (n=${num(n)})`, nome: c, n, sim: p('Sim'), nao: p('Não'), sem: p(SEM) }
    })
    .filter((d) => d.n > 0)

  /* ---------------- perfil */
  const fe = serie('faixa_etaria').map((d) => ({ ...d, valor: d.casos, cor: d.categoria === 'Idade a confirmar' ? CINZA : undefined }))
  const criancas = mapa(serie('faixa_etaria'))['0 a 11 anos'] ?? 0
  const lp = semNoFim([...serie('local_picada')].sort((a, b) => b.casos - a.casos)).map((d) => cinzaSem({ ...d, valor: d.casos }))
  const maos = lp.filter((d) => ['Mão', 'Dedo da mão'].includes(d.categoria)).reduce((s, d) => s + d.casos, 0)
  const rc = semNoFim(serie('raca_cor')).map((d) => cinzaSem({ ...d, valor: r2((100 * d.casos) / total) }))
  const es = semNoFim([...serie('escolaridade')].sort((a, b) => b.casos - a.casos)).map((d) => cinzaSem({ ...d, valor: r2((100 * d.casos) / total) }))
  const fcl = serie('faixa_classificacao').map((d) => {
    const [f, c] = d.categoria.split('|')
    return { f, c, casos: d.casos }
  })
  const grav = FAIXAS.map((f) => {
    const lin = fcl.filter((d) => d.f === f)
    const n = lin.reduce((s, d) => s + d.casos, 0)
    const mg = lin.filter((d) => d.c === 'Moderado' || d.c === 'Grave').reduce((s, d) => s + d.casos, 0)
    return { categoria: f, casos: n, mg, valor: n ? r2((100 * mg) / n) : 0 }
  }).filter((d) => d.casos >= MINIMO_CASOS)
  const topGrav = grav.length ? grav.reduce((a, b) => (b.valor > a.valor ? b : a)) : null
  const sx = mapa(serie('sexo'))
  const trab = mapa(serie('trabalho'))['Sim'] ?? 0
  const ev = mapa(serie('evolucao'))
  const obitos = Object.entries(ev).filter(([k]) => k.startsWith('Óbito')).reduce((s, [, x]) => s + x, 0)

  const fmtP = (x) => `${num(x, 1)}%`

  return (
    <>
      {cabecalho}
      {filtros}

      <Alert variant="info" title="Sobre os dados">
        Os números são de <strong>acidentes notificados</strong> ao SINAN, e não da população de escorpiões.
        Período da base: de 2016 a 01/09/2026, com <strong>2026 incompleto</strong>.{' '}
        {COTIA ? (
          <>
            Aqui estão só as pessoas que <strong>moram em Cotia</strong>, picadas na cidade ou fora dela. Cotia tem{' '}
            <strong>poucos casos por ano</strong> (de 2 a 12), então pequenas variações mudam bastante os percentuais.
            Para ver o padrão com mais segurança, compare com <strong>13 municípios, por residência</strong>.
          </>
        ) : (
          <>
            Aqui estão as pessoas que moram em Cotia ou em mais 12 municípios da região. A cidade de São Paulo reúne
            71% dos casos e 80% da população, então o padrão regional reflete sobretudo a capital.
          </>
        )}{' '}
        Base {META.versao_base}: Equipe 1 (Engenharia de Dados) e Equipe 2 (Estatística).
      </Alert>

      <Section title="Visão geral" icon={Activity}>
        <div className="grid grid--4">
          <StatCard icon={Activity} label="Pessoas picadas" value={num(total)} foot={`Casos notificados em ${periodo}${parcial}.`} />
          <StatCard icon={CalendarRange} label="Na primavera e no verão" value={totComp ? pct(quente, totComp, 1) : '—'} foot="Setembro a fevereiro, só nos anos completos do período." />
          <StatCard icon={Clock} label="Atendidos em até 3 horas" value={pct(ate3, comTempo, 1)} foot={`Entre os casos com o tempo informado. Sobre todos: ${pct(ate3, total, 1)}.`} />
          <StatCard
            icon={Percent}
            label="Taxa por 100 mil hab. por ano"
            value={COTIA ? num(txCotia.taxa, 1) : num(conj.taxa, 2)}
            foot={COTIA ? `Cotia, 2016–2025: a ${posCotia}ª de 13 municípios. Não muda com os filtros.` : 'Os 13 municípios juntos, 2016–2025 (Censo 2022). Não muda com os filtros.'}
          />
        </div>
      </Section>

      <Section title="Sazonalidade" icon={CalendarRange} hint="Pela data do acidente · só anos completos (2026 fica fora)">
        {!nAnos ? (
          <Alert variant="warning" title="Só 2026 selecionado">
            2026 vai até 01/09 e não tem todos os meses: a sazonalidade usa apenas anos completos. Amplie o período.
          </Alert>
        ) : (
          <div className="grid grid--wide">
            <Bloco
              titulo={T('Média de pessoas picadas por mês')}
              leitura={`Média por ano de ${anosComp[0]} a ${anosComp.at(-1)}. O mês com a maior média é ${topMes.categoria}.`}
              fonte={FONTE_COMP}
              nota={COTIA ? 'Com poucos casos, a média de Cotia oscila muito de um mês para outro.' : 'No estado, o pico é em novembro (CVE-SP); nesta base, a maior média é em outubro.'}
              tabela={tab(['Mês', 'Pessoas picadas (soma)', 'Média por ano'], porMes, ['categoria', (d) => num(d.casos), (d) => num(d.valor, 2)])}
            >
              <Vertical data={porMes} nome="Média por mês" dec={decMes} rotulos={!COTIA} />
            </Bloco>
            <Bloco
              titulo={T('Por estação do ano')}
              leitura={`Primavera e verão (setembro a fevereiro) reúnem ${pct(quente, totComp, 1)} dos casos.`}
              fonte={FONTE_COMP}
              nota="Verão: dez–fev; outono: mar–mai; inverno: jun–ago; primavera: set–nov."
              tabela={tab(['Estação', 'Pessoas picadas', '%'], porEstacao, ['categoria', (d) => num(d.casos), (d) => fmtP(d.valor)])}
            >
              <Horizontal data={porEstacao} nome="% dos casos" dec={1} sufixo="%" largura={90} />
            </Bloco>
          </div>
        )}
      </Section>

      <Section title="Evolução ao longo dos anos" icon={TrendingUp} hint="2026 em cinza (ano incompleto)">
        <Bloco
          titulo={T('Pessoas picadas por ano')}
          leitura={leitAno}
          fonte={FONTE}
          nota={a1 === ANO_PARCIAL ? '2026 (cinza) vai até 01/09/2026 e está sujeito a notificações tardias.' : undefined}
          tabela={tab(['Ano', 'Pessoas picadas'], porAno, ['categoria', (d) => num(d.valor)])}
        >
          <Vertical data={porAno} altura={250} />
        </Bloco>
      </Section>

      <Section title="Clima e ocorrência" icon={CloudRain} hint="Estação automática A755 (Barueri/SP), usada como aproximação regional">
        <Alert variant="warning" title="Leitura com cuidado">
          O clima vem de <strong>uma única estação</strong> (A755, em Barueri), com o dia contado em horário universal
          (UTC), e não reflete cada bairro. Os gráficos mostram <strong>associação</strong> entre calor e acidentes; isso
          não prova que o clima cause os acidentes. A chuva não foi medida em {num(META.dias_sem_chuva_medida)} dias da
          série: ausência de medição não é ausência de chuva.
        </Alert>
        <div className="grid grid--2" style={{ marginTop: 'var(--sp-4)' }}>
          {fx.length > 0 && (
            <Bloco
              titulo={T(`Média de pessoas picadas ${unid}, por temperatura do dia`)}
              leitura={`Em dias até 16 °C a média é de ${num(fx[0].valor, 2)} pessoa picada ${unid}; acima de 25 °C, ${num(fx.at(-1).valor, 2)}.`}
              fonte={FONTE_CLIMA}
              nota={COTIA ? 'Com poucos casos por dia em Cotia, a diferença entre as faixas não é confiável.' : 'A faixa acima de 25 °C tem poucos dias (cerca de 180).'}
              tabela={tab(['Temperatura média do dia', 'Dias', 'Pessoas picadas', `Média ${unid}`], fx, ['categoria', (d) => num(d.dias), (d) => num(d.casos), (d) => num(d.valor, 2)])}
            >
              <Vertical data={fx} nome={`Pessoas picadas ${unid}`} dec={2} />
            </Bloco>
          )}
          <Bloco
            titulo={T('Pessoas picadas e temperatura média, por mês')}
            leitura={
              nAnos
                ? `A linha laranja mostra a média de pessoas picadas em cada mês (${anosComp[0]}–${anosComp.at(-1)}) e a verde, a temperatura média do mês. Mais picadas em ${topMes.categoria}, menos em ${minMes.categoria}; o mês mais quente é ${tQuente.categoria} e o mais frio, ${tFrio.categoria}.`
                : 'Selecione ao menos um ano completo para ver as picadas por mês.'
            }
            legenda={[{ label: 'Pessoas picadas (média por mês)', color: LARANJA }, { label: 'Temperatura média (°C)', color: VERDE }]}
            fonte={FONTE_CLIMA}
            nota={`Eixo da esquerda: pessoas picadas; eixo da direita: °C. Correlação de Spearman com a temperatura do dia (2016 a 31/08/2026): ρ = ${num(cr['Temperatura média'].rho, 2)}${COTIA ? ', muito fraca com poucos casos por dia' : ', fraca'}. Associação não indica causa.`}
            tabela={tab(['Mês', 'Pessoas picadas (média)', 'Temperatura média (°C)'], climaMes, ['categoria', (d) => num(d.picadas, 2), (d) => (d.temp === null ? '—' : num(d.temp, 1))])}
          >
            <ResponsiveContainer width="100%" height={270}>
              <LineChart data={climaMes} margin={{ top: 16, right: 4, bottom: 4, left: -14 }}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="categoria" {...axisProps} interval={0} />
                <YAxis yAxisId="p" {...axisProps} tickFormatter={(x) => num(x)} />
                <YAxis yAxisId="t" orientation="right" width={34} {...axisProps} domain={['dataMin - 1', 'dataMax + 1']} tickFormatter={(x) => `${num(x)}°`} />
                <Tooltip content={<ChartTooltip />} />
                <Line yAxisId="p" dataKey="picadas" name="Pessoas picadas (média)" stroke={LARANJA} strokeWidth={2.5} dot={{ r: 3, fill: LARANJA }} {...semAnimacao} />
                <Line yAxisId="t" dataKey="temp" name="Temperatura média (°C)" stroke={VERDE} strokeWidth={2} dot={{ r: 3, fill: VERDE }} {...semAnimacao} />
              </LineChart>
            </ResponsiveContainer>
          </Bloco>
        </div>
      </Section>

      <Section title="Taxa por 100 mil habitantes" icon={Percent} hint="Para comparar municípios de tamanhos diferentes · 2016–2025 · não muda com os filtros">
        <div className="grid grid--2">
          <Bloco
            titulo="Taxa média anual por município · 13 municípios, por residência"
            leitura={`Cotia (em laranja) teve ${num(txCotia.taxa, 1)} casos por 100 mil habitantes por ano, a ${posCotia}ª de 13; o conjunto dos 13 municípios teve ${num(conj.taxa, 2)}.`}
            fonte={FONTE_TAXA}
            nota="População de 2022 usada em todos os anos. Municípios com poucos casos (Vargem Grande Paulista, Itapecerica da Serra, Ibiúna) têm taxas instáveis."
            tabela={tab(['Município', 'População (Censo 2022)', 'Casos 2016–2025', 'Taxa média anual', 'Taxa 2025'], taxas, ['municipio', (d) => num(d.populacao), (d) => num(d.casos_2016_2025), (d) => num(d.taxa, 2), (d) => num(d.taxa_2025, 2)])}
          >
            <Horizontal data={taxas.map((t) => ({ categoria: t.municipio, valor: t.taxa, cor: t.municipio === 'Cotia' ? LARANJA : undefined }))} nome="Casos por 100 mil hab. por ano" dec={1} largura={160} />
          </Bloco>
          <Bloco
            titulo="Taxa em crianças de 0 a 9 anos · 13 municípios, por residência"
            leitura={`Casos em crianças de 0 a 9 anos por 100 mil crianças dessa idade, por ano. Conjunto: ${num(conj.taxa_0_9, 2)}; Cotia: ${num(txCotia.taxa_0_9, 2)}.`}
            fonte={FONTE_TAXA}
            nota="Mesma ordem do gráfico ao lado. A população de 0 a 9 anos de Cotia (38.011) foi informada pela Equipe 2; fonte a confirmar. Taxas com poucos casos são instáveis."
            tabela={tab(['Município', 'População 0 a 9 anos', 'Casos 0 a 9 anos', 'Taxa 0 a 9 anos'], taxas, ['municipio', (d) => num(d.populacao_0_9), (d) => num(d.casos_0_9), (d) => num(d.taxa_0_9, 2)])}
          >
            <Horizontal data={taxas.map((t) => ({ categoria: t.municipio, valor: t.taxa_0_9, cor: t.municipio === 'Cotia' ? LARANJA : undefined }))} nome="Casos por 100 mil crianças por ano" dec={1} largura={160} />
          </Bloco>
        </div>
      </Section>

      <Section title="Onde ocorrem os acidentes" icon={MapIcon} hint="Município onde mora × município onde foi picado">
        <Bloco
          titulo={T('A pessoa foi picada no município onde mora?')}
          leitura={COTIA ? `${num(fora)} dos ${num(total)} moradores de Cotia notificados foram picados em outro município.` : `${pct(fora, total, 1)} das pessoas foram picadas fora do município onde moram. Contagens absolutas refletem o tamanho da população: para comparar, use as taxas acima.`}
          legenda={[{ label: SIT[0], color: VERDE }, { label: SIT[1], color: LARANJA }]}
          fonte={FONTE}
          nota={COTIA ? undefined : 'Mostra os 8 municípios com mais casos.'}
          tabela={tab(['Município onde mora', SIT[0], SIT[1]], roDados, ['categoria', (d) => num(d.mesmo), (d) => num(d.outro)])}
        >
          <Empilhado data={roDados} series={[{ key: 'mesmo', nome: SIT[0], cor: VERDE }, { key: 'outro', nome: SIT[1], cor: LARANJA }]} largura={160} />
        </Bloco>
      </Section>

      <Section title="Atendimento e soro" icon={Syringe}>
        <div className="grid grid--wide">
          <Bloco
            titulo={T('Tempo entre a picada e o atendimento')}
            leitura={`${pct(ate3, comTempo, 1)} dos casos com o tempo informado foram atendidos em até 3 horas (${pct(ate3, total, 1)} de todos os casos).`}
            fonte={FONTE}
            nota="O campo vem em faixas de tempo. “Sem informação” (cinza) fica fora do percentual."
            tabela={tab(['Tempo até o atendimento', 'Pessoas picadas'], serie('tempo_atendimento'), ['categoria', (d) => num(d.casos)])}
          >
            <Horizontal data={serie('tempo_atendimento').map((d) => cinzaSem({ ...d, valor: d.casos }))} largura={110} />
          </Bloco>
          {COTIA ? (
            <ChartCard title="Soro por classificação do caso">
              <Alert variant="info" title="Disponível só para os 13 municípios">
                Cotia tem poucos casos moderados e graves. Para não expor vítimas nem tirar conclusões de pouquíssimos
                casos, a gravidade, o soro e o óbito não são mostrados só para Cotia. Troque para{' '}
                <strong>13 municípios, por residência</strong>.
              </Alert>
            </ChartCard>
          ) : (
            <Bloco
              titulo={T('Soro por classificação do caso')}
              leitura={`Quanto mais grave o caso, maior o uso de soro: ${soro.map((d) => `${d.nome.toLowerCase()} ${num(d.sim, 1)}%`).join('; ')}. A decisão de aplicar soro é sempre da equipe de saúde.`}
              legenda={[{ label: 'Recebeu soro', color: VERDE }, { label: 'Não recebeu', color: LARANJA }, { label: SEM, color: CINZA }]}
              fonte={FONTE}
              nota="Registro administrativo: não avalia se o tratamento foi adequado. Casos sem classificação não aparecem."
              tabela={tab(['Classificação', 'Sim', 'Não', SEM], soro, ['categoria', (d) => fmtP(d.sim), (d) => fmtP(d.nao), (d) => fmtP(d.sem)])}
            >
              <Empilhado data={soro} sufixo="%" dominio={[0, 100]} largura={130} series={[{ key: 'sim', nome: 'Sim', cor: VERDE }, { key: 'nao', nome: 'Não', cor: LARANJA }, { key: 'sem', nome: SEM, cor: CINZA }]} />
            </Bloco>
          )}
        </div>
      </Section>

      <Section title="Quem é picado e onde no corpo" icon={Hand} hint="Descreve quem foi notificado, não o risco de cada grupo">
        <div className="grid grid--2">
          <Bloco
            titulo={T('Faixa etária')}
            leitura={grupo === 'Todas' ? `Adultos são a maioria. Crianças de 0 a 11 anos somam ${num(criancas)} casos (${pct(criancas, total)}) e pedem atenção pelo risco maior de gravidade.` : `Filtro ativo: ${grupo.toLowerCase()}.`}
            fonte={FONTE}
            nota="“Idade a confirmar” (cinza): registros com idade “0 dias”, provável dado ausente."
            tabela={tab(['Faixa etária', 'Pessoas picadas'], fe, ['categoria', (d) => num(d.casos)])}
          >
            <Horizontal data={fe} largura={120} />
          </Bloco>
          <Bloco
            titulo={T('Parte do corpo atingida')}
            leitura={`Mãos e dedos das mãos respondem por ${pct(maos, total)} dos acidentes: cuidado ao mexer em entulho, roupas e calçados.`}
            fonte={FONTE}
            tabela={tab(['Local da picada', 'Pessoas picadas'], lp, ['categoria', (d) => num(d.casos)])}
          >
            <Horizontal data={lp} largura={110} />
          </Bloco>
        </div>

        {!COTIA && (
          <>
            <div className="grid grid--2" style={{ marginTop: 'var(--sp-4)' }}>
              <Bloco
                titulo={T('Raça/cor')}
                leitura={`${pct(rc.find((d) => d.categoria === SEM)?.casos ?? 0, total, 1)} dos casos estão sem informação de raça/cor.`}
                fonte={FONTE}
                nota="Sem a população de cada grupo, não dá para dizer que um grupo tem mais risco."
                tabela={tab(['Raça/cor', 'Pessoas picadas', '%'], rc, ['categoria', (d) => num(d.casos), (d) => fmtP(d.valor)])}
              >
                <Horizontal data={rc} nome="% dos casos" dec={1} sufixo="%" largura={110} />
              </Bloco>
              <Bloco
                titulo={T('Escolaridade')}
                leitura={`${pct(es.find((d) => d.categoria === SEM)?.casos ?? 0, total, 1)} dos casos estão sem informação de escolaridade, o que limita qualquer comparação.`}
                fonte={FONTE}
                nota="“Não se aplica”: crianças em idade pré-escolar."
                tabela={tab(['Escolaridade', 'Pessoas picadas', '%'], es, ['categoria', (d) => num(d.casos), (d) => fmtP(d.valor)])}
              >
                <Horizontal data={es} nome="% dos casos" dec={1} sufixo="%" largura={200} />
              </Bloco>
            </div>
            {topGrav && (
              <div style={{ marginTop: 'var(--sp-4)' }}>
                <Bloco
                  titulo={T('Casos moderados ou graves por faixa etária')}
                  leitura={`A proporção de casos moderados ou graves é maior em ${topGrav.categoria} (${num(topGrav.valor, 1)}%). Por isso a orientação é levar crianças picadas ao atendimento imediatamente.`}
                  fonte={FONTE}
                  nota="Denominador: todos os casos da faixa, inclusive sem classificação. Faixas com menos de 20 casos não aparecem."
                  tabela={tab(['Faixa etária', 'Pessoas picadas', 'Moderados ou graves', '%'], grav, ['categoria', (d) => num(d.casos), (d) => num(d.mg), (d) => fmtP(d.valor)])}
                >
                  <Vertical data={grav} nome="% moderados ou graves" dec={1} sufixo="%" altura={240} />
                </Bloco>
              </div>
            )}
          </>
        )}
        <p className="pf-nota">
          Sexo: {num(sx['Masculino'] ?? 0)} masculino ({pct(sx['Masculino'] ?? 0, total, 1)}) e {num(sx['Feminino'] ?? 0)} feminino.{' '}
          {num(trab)} acidentes foram relacionados ao trabalho.
          {!COTIA && ` ${num(ev['Cura'] ?? 0)} casos evoluíram para cura e ${num(ev[SEM] ?? 0)} estão sem informação${obitos ? `; ${obitos} óbito(s) registrado(s)` : ''}.`}
        </p>
      </Section>

      <Section title="Como ler esses dados" icon={BookOpenCheck}>
        <div className="card card--plain">
          <ul className="pf-lista">
            <li>Os números são <strong>acidentes notificados</strong> no SINAN, não a quantidade de escorpiões na cidade nem as vezes em que um escorpião foi apenas visto.</li>
            <li>Período da base: de 2016 a <strong>01/09/2026</strong>. 2026 está incompleto, aparece em cinza e fica fora das médias e das taxas.</li>
            <li><strong>Contagem ou taxa?</strong> A contagem mostra quantas pessoas foram picadas; a <strong>taxa por 100 mil habitantes</strong> permite comparar municípios de tamanhos diferentes.</li>
            <li>O clima vem de <strong>uma única estação</strong> (A755, Barueri), com o dia em horário universal (UTC), usada como aproximação regional. Ele mostra <strong>associação</strong> com os acidentes, não causa.</li>
            <li>Campos sem resposta aparecem como <strong>“Sem informação”</strong> e ficam visíveis nos gráficos (em cinza).</li>
            <li>Cruzamentos de sexo ou faixa etária com menos de {MINIMO_CASOS} casos não são exibidos, para proteger a privacidade das vítimas.</li>
            <li>{COTIA ? 'Cotia tem poucos casos por ano: percentuais mudam muito com poucos casos. Gravidade, soro e óbito não são mostrados só para Cotia.' : 'A cidade de São Paulo concentra a maior parte das notificações e da população, então o padrão regional reflete sobretudo a capital.'}</li>
            <li>A atenção maior com crianças se deve ao risco de gravidade, não a uma preferência do escorpião por picar crianças.</li>
          </ul>
        </div>
        <p className="pf-st__rodape">
          <strong>Fonte:</strong> SINAN (base {META.versao_base}, Equipes 1 e 2), INMET e IBGE, Censo 2022 ·{' '}
          <strong>Revisão:</strong> {ULTIMA_ATUALIZACAO} · <strong>Responsável:</strong> Equipe 4 (Produto, UX e
          Narrativa). O painel usa apenas tabelas agregadas, sem dados individuais. Material educativo: não substitui a
          avaliação de profissionais de saúde.
        </p>
      </Section>

      <PageNav ids={['fontes', 'atendimento', 'prevencao']} />
    </>
  )
}
