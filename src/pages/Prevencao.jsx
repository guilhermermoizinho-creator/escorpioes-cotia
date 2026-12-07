import { Home as HomeIcon, Info, ShieldCheck, Trees, XCircle } from 'lucide-react'

import Alert from '../components/Alert.jsx'
import PageHeader from '../components/PageHeader.jsx'
import PageNav from '../components/PageNav.jsx'
import Section from '../components/Section.jsx'
import TipCard from '../components/TipCard.jsx'
import { complementos, dentroDeCasa, foraDeCasa, naoFazer } from '../data/prevencao.js'

export default function Prevencao() {
  return (
    <>
      <PageHeader
        eyebrow="Prevenção"
        icon={ShieldCheck}
        title="Reduza o risco de acidentes"
        lead="A prevenção funciona atacando três pontos: tirar o esconderijo, cortar o alimento e fechar as entradas."
      />

      <Section title="Dentro de casa" icon={HomeIcon}>
        <div className="grid grid--2">
          {dentroDeCasa.map((item) => (
            <TipCard key={item.title} {...item} />
          ))}
        </div>
      </Section>

      <Section title="Fora de casa" icon={Trees}>
        <div className="grid grid--2">
          {foraDeCasa.map((item) => (
            <TipCard key={item.title} {...item} />
          ))}
        </div>
      </Section>

      <Section title="Vale saber" icon={Info}>
        <div className="grid grid--3">
          {complementos.map((item) => (
            <TipCard key={item.title} {...item} />
          ))}
        </div>
      </Section>

      <Section title="O que não ajuda" icon={XCircle}>
        <div className="grid grid--2">
          {naoFazer.map((item) => (
            <TipCard key={item.title} {...item} />
          ))}
          <div>
            <Alert variant="info" title="Quando o problema é do entorno">
              Terrenos baldios, entulho em via pública e falta de manutenção em áreas de terceiros
              afetam toda a vizinhança e não se resolvem apenas dentro de casa. Peça a limpeza ao
              proprietário ou à Prefeitura.
            </Alert>
          </div>
        </div>
      </Section>

      <Section title="Resumo em uma frase" icon={ShieldCheck}>
        <div className="emergency-banner" style={{ background: 'var(--green-50)', borderColor: 'var(--green-100)' }}>
          <span
            className="emergency-banner__icon"
            style={{ background: 'var(--green-600)', boxShadow: 'none' }}
            aria-hidden="true"
          >
            <ShieldCheck size={22} strokeWidth={2.2} />
          </span>
          <div>
            <p className="emergency-banner__title" style={{ color: 'var(--green-800)' }}>
              Sem esconderijo, sem alimento e sem entrada.
            </p>
            <p className="emergency-banner__text" style={{ color: 'var(--ink-muted)' }}>
              Limpeza, vedação e controle de baratas resolvem a maior parte dos casos. A partir de
              julho, e principalmente perto de novembro, a atenção precisa ser redobrada.
            </p>
          </div>
        </div>
      </Section>

      <PageNav ids={['encontrei', 'conheca', 'faq']} />
    </>
  )
}
