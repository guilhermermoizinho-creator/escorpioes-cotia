import {
  AlertCircle,
  Bug,
  Clock,
  Eye,
  Home as HomeIcon,
  MapPin,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'

import Alert from '../components/Alert.jsx'
import Badge from '../components/Badge.jsx'
import PageHeader from '../components/PageHeader.jsx'
import PageNav from '../components/PageNav.jsx'
import Section from '../components/Section.jsx'
import TipCard from '../components/TipCard.jsx'
import HabitatScene from '../components/illustrations/HabitatScene.jsx'
import ScorpionAnatomy from '../components/illustrations/ScorpionAnatomy.jsx'
import ScorpionSpecies from '../components/illustrations/ScorpionSpecies.jsx'
import {
  NIVEIS_RISCO,
  caracteristicas,
  especies,
  habitos,
  locais,
  sinaisDeRisco,
} from '../data/escorpioes.js'

export default function Conheca() {
  return (
    <>
      <PageHeader
        eyebrow="Identificação"
        icon={Bug}
        title="Conheça os escorpiões"
        lead="Entender o que são, como se comportam e onde costumam se abrigar é o primeiro passo para reduzir o risco de encontros e de acidentes."
      />

      <Section title="O que são escorpiões" icon={Sparkles}>
        <div className="split">
          <div>
            <p className="section__text">
              Escorpiões são aracnídeos — o mesmo grupo das aranhas e dos carrapatos. Têm o corpo
              dividido em cefalotórax, abdome segmentado e cauda articulada, que termina em uma
              estrutura chamada télson, onde fica o ferrão.
            </p>
            <p className="section__text">
              Não são insetos e não constroem ninhos ou teias. Vivem em abrigos temporários:
              qualquer espaço estreito, escuro e protegido serve. É essa flexibilidade que explica
              a presença deles em áreas urbanas, inclusive dentro de residências.
            </p>
            <p className="section__text">
              Injetam veneno pelo ferrão na ponta da cauda. Aparecem o ano todo, mas aumentam nos
              meses mais quentes e úmidos.
            </p>
            <p className="section__text">
              Eles não atacam de forma espontânea. A picada é uma reação de defesa, quase sempre
              quando o animal é pressionado contra a pele — ao calçar um sapato, vestir uma roupa
              ou apoiar a mão em um local onde ele está abrigado.
            </p>
          </div>

          <figure className="figure" style={{ margin: 0 }}>
            <ScorpionAnatomy />
            <figcaption className="figure__caption">
              Anatomia externa em vista superior. Ilustração didática, fora de escala.
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section
        title="Espécies que importam para a saúde"
        icon={ShieldAlert}
        hint="Gênero Tityus, no estado de São Paulo"
      >
        <div className="grid grid--3">
          {especies.map((especie) => (
            <article className="card" key={especie.cientifico}>
              <ScorpionSpecies cientifico={especie.cientifico} nome={especie.nome} />
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 'var(--sp-3)',
                  marginBottom: 6,
                }}
              >
                <h3 className="card__title" style={{ marginBottom: 0 }}>
                  {especie.nome}
                </h3>
                {especie.destaque && <Badge tone="danger">Maior risco</Badge>}
              </div>
              <p className="card__text" style={{ fontStyle: 'italic', marginBottom: 6 }}>
                {especie.cientifico}
              </p>
              <p className="card__text">{especie.texto}</p>
              {especie.reconhecer && (
                <p className="card__text" style={{ marginTop: 8 }}>
                  <strong>Como reconhecer:</strong> {especie.reconhecer}
                </p>
              )}
            </article>
          ))}
        </div>

        <p className="section__hint" style={{ marginTop: 'var(--sp-3)' }}>
          Ilustrações didáticas, fora de escala e com cores aproximadas. As três espécies medem de
          5 a 7 cm e podem ser confundidas entre si: nunca pegue o animal para identificar.
        </p>

        <div style={{ marginTop: 'var(--sp-5)' }}>
          <Alert variant="info" title="Em Cotia" icon={MapPin}>
            Segundo a Prefeitura, o escorpião-marrom foi mais registrado na Granja Viana e no
            Centro, e o amarelo em Caucaia (dado de 2023). Em 2026, a Vigilância Ambiental
            descreveu o amarelo como o mais comum na região, ao lado do marrom. A Prefeitura recebe
            em média de três a cinco avisos de escorpiões por mês.
          </Alert>
        </div>
      </Section>

      <Section title="Características" icon={Eye} hint="Como reconhecer o animal">
        <div className="grid grid--2">
          {caracteristicas.map((item) => (
            <TipCard key={item.title} {...item} />
          ))}
        </div>
      </Section>

      <Section title="Hábitos" icon={Clock} hint="Quando e como se comportam">
        <div className="grid grid--2">
          {habitos.map((item) => (
            <TipCard key={item.title} {...item} />
          ))}
        </div>
      </Section>

      <Section title="Onde costumam aparecer" icon={MapPin}>
        <figure className="figure" style={{ margin: '0 0 var(--sp-5)' }}>
          <HabitatScene />
          <figcaption className="figure__caption">
            Abrigos frequentes em áreas urbanas. Ilustração didática, fora de escala.
          </figcaption>
        </figure>

        <div className="grid grid--2">
          {locais.map((local) => {
            const nivel = NIVEIS_RISCO[local.risco]
            return (
              <article className="card" key={local.nome}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 'var(--sp-3)',
                    marginBottom: 6,
                  }}
                >
                  <h3 className="card__title" style={{ marginBottom: 0 }}>
                    <HomeIcon size={16} strokeWidth={2.1} aria-hidden="true" />
                    {local.nome}
                  </h3>
                  <Badge tone={nivel.tone}>{nivel.label}</Badge>
                </div>
                <p className="card__text">{local.detalhe}</p>
              </article>
            )
          })}
        </div>
      </Section>

      <Section title="Como identificar possíveis riscos" icon={AlertCircle}>
        <p className="section__text" style={{ marginBottom: 'var(--sp-4)' }}>
          A presença de escorpiões raramente é um evento isolado. Alguns sinais no imóvel e no
          entorno indicam condições favoráveis e merecem atenção:
        </p>

        <div className="card card--plain">
          <ul className="check-list">
            {sinaisDeRisco.map((sinal) => (
              <li key={sinal}>
                <AlertCircle size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>{sinal}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ marginTop: 'var(--sp-5)' }}>
          <Alert variant="warning" title="Identificação de espécie">
            A avaliação de risco pela aparência do animal não é confiável para o público geral.
            Não se aproxime para identificar a espécie: avise a Vigilância Ambiental de Cotia, que
            faz a avaliação técnica.
          </Alert>
        </div>
      </Section>

      <PageNav ids={['prevencao', 'encontrei', 'picada']} />
    </>
  )
}
