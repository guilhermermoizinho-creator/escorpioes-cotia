import { Building2, Compass, Landmark, Phone, Stethoscope } from 'lucide-react'

import Alert from '../components/Alert.jsx'
import Badge from '../components/Badge.jsx'
import PageHeader from '../components/PageHeader.jsx'
import PageNav from '../components/PageNav.jsx'
import Section from '../components/Section.jsx'
import UnitCard from '../components/UnitCard.jsx'
import { canaisMunicipais, contatosPrefeitura, triagem, unidades } from '../data/atendimento.js'

export default function Atendimento() {
  return (
    <>
      <PageHeader
        eyebrow="Rede de atendimento"
        icon={Stethoscope}
        title="Atendimento em Cotia"
        lead="Onde procurar ajuda em caso de picada e para avisar sobre escorpiões."
      />

      <Section title="Para onde ir em cada situação" icon={Compass}>
        <div className="grid grid--2">
          {triagem.map((item) => (
            <article className="card" key={item.situacao}>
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
                  {item.situacao}
                </h3>
                <Badge tone={item.tom}>
                  {item.tom === 'danger' ? 'Urgente' : item.tom === 'warning' ? 'Prioritário' : 'Orientação'}
                </Badge>
              </div>
              <p className="card__text">{item.acao}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Unidades e serviços" icon={Building2}>
        <div className="grid grid--wide">
          {unidades.map((unidade) => (
            <UnitCard key={unidade.id} unit={unidade} />
          ))}
        </div>

        <p className="section__hint" style={{ marginTop: 'var(--sp-4)' }}>
          O botão “Ver localização” abre o serviço no Google Maps.
        </p>
      </Section>

      <Section
        title="Outros contatos da Prefeitura"
        icon={Landmark}
        hint="Não atendem picadas: nesse caso, ligue SAMU 192"
      >
        <div className="grid grid--wide">
          {contatosPrefeitura.map((unidade) => (
            <UnitCard key={unidade.id} unit={unidade} />
          ))}
        </div>
        <p className="section__hint" style={{ marginTop: 'var(--sp-4)' }}>
          Contatos levantados pela equipe em 02/12/2026. Úteis para pedir informações e
          encaminhamentos à Prefeitura (por exemplo, sobre terrenos e limpeza urbana).
        </p>
      </Section>

      <Section title="Canais municipais" icon={Phone}>
        <div className="grid grid--2">
          {canaisMunicipais.map((canal) => (
            <article className="card" key={canal.nome}>
              <h3 className="card__title">
                <Phone size={16} strokeWidth={2.2} aria-hidden="true" />
                {canal.nome}
              </h3>
              <p className="card__text">{canal.valor}</p>
            </article>
          ))}
        </div>
      </Section>

      <Alert variant="danger" title="Em caso de picada">
        Não aguarde retorno de canal administrativo. Procure atendimento médico imediatamente ou
        ligue SAMU 192 ou Bombeiros 193.
      </Alert>

      <PageNav ids={['picada', 'dados', 'fontes']} />
    </>
  )
}
