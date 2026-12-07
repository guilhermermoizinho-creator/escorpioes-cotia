import { HeartPulse, Info, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

import LinkCard from '../components/LinkCard.jsx'
import Section from '../components/Section.jsx'
import Alert from '../components/Alert.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ScorpionAnatomy from '../components/illustrations/ScorpionAnatomy.jsx'
import { navItem, pathOf } from '../data/navigation.js'
import { ULTIMA_ATUALIZACAO, VERSAO_CONTEUDO } from '../data/fontes.js'

const destaques = [
  {
    id: 'prevencao',
    icon: ShieldCheck,
    title: 'Prevenção',
    text: 'Reduza o risco de acidentes.',
    cue: 'Ver recomendações',
  },
  {
    id: 'encontrei',
    title: 'Encontrei um escorpião',
    text: 'Saiba como agir com segurança.',
    cue: 'Ver passo a passo',
  },
  {
    id: 'atendimento',
    title: 'Atendimento',
    text: 'Veja onde procurar ajuda.',
    cue: 'Ver unidades',
  },
]

export default function Home() {
  return (
    <>
      <PageHeader
        eyebrow="Portal informativo"
        icon={Sparkles}
        title="Bem-vindo ao portal"
        lead="Informação confiável sobre escorpiões para o morador de Cotia."
      />

      <p className="section__text" style={{ marginBottom: 'var(--sp-5)' }}>
        Escorpiões vivem em áreas urbanas e rurais de Cotia e ficam mais ativos com o calor. Neste
        portal você encontra como reconhecer e evitar esses animais, o que fazer se encontrar um em
        casa e, principalmente, como agir e onde buscar atendimento em caso de picada. Todo o
        conteúdo é baseado em fontes oficiais de saúde.
      </p>

      <div className="grid grid--3">
        {destaques.map((item) => {
          const nav = navItem(item.id)
          return (
            <LinkCard
              key={item.id}
              to={nav.path}
              icon={item.icon ?? nav.icon}
              title={item.title}
              text={item.text}
              cue={item.cue}
            />
          )
        })}
      </div>

      <Section className="section--emergencia">
        <Alert variant="danger" title="Em caso de picada" icon={HeartPulse}>
          Procure atendimento médico imediatamente. Em urgência, ligue SAMU 192 ou Bombeiros
          193.{' '}
          <Link to={pathOf('picada')}>Ver orientações de emergência</Link>.
        </Alert>
      </Section>

      <Section title="Como usar este portal" icon={Info}>
        <div className="split">
          <div>
            <p className="section__text">
              O conteúdo está organizado em nove seções, acessíveis pelo menu lateral. Cada uma
              responde a uma situação específica — da prevenção no dia a dia à conduta em caso de
              acidente.
            </p>
            <p className="section__text">
              As informações têm caráter educativo e não substituem a avaliação de um profissional
              de saúde. Dados oficiais do município são publicados à medida que são confirmados
              junto às fontes responsáveis.
            </p>

            <div className="grid grid--2" style={{ marginTop: 'var(--sp-5)' }}>
              <LinkCard
                to={pathOf('conheca')}
                icon={navItem('conheca').icon}
                title="Conheça os escorpiões"
                text="Características, hábitos e onde costumam aparecer."
                cue="Ver página"
              />
              <LinkCard
                to={pathOf('dados')}
                icon={navItem('dados').icon}
                title="Dados de Cotia"
                text="Painel com filtros: época do ano, clima, taxas e quem é picado."
                cue="Abrir painel"
              />
            </div>
          </div>

          <figure className="figure" style={{ margin: 0 }}>
            <ScorpionAnatomy />
            <figcaption className="figure__caption">
              Esquema da anatomia externa. Ilustração didática, fora de escala.
            </figcaption>
          </figure>
        </div>
      </Section>

      <p className="footnote">
        Portal Escorpiões em Cotia, versão {VERSAO_CONTEUDO}, com dados das Equipes 1 e 2, conteúdo da Equipe 3 e
        painel da Equipe 4. Última atualização do conteúdo em {ULTIMA_ATUALIZACAO}.
      </p>
    </>
  )
}
