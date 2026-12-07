import { Link } from 'react-router-dom'
import {
  Baby,
  Ban,
  HeartPulse,
  ListOrdered,
  Phone,
  Siren,
  Stethoscope,
  Syringe,
} from 'lucide-react'

import Alert from '../components/Alert.jsx'
import Badge from '../components/Badge.jsx'
import PageHeader from '../components/PageHeader.jsx'
import PageNav from '../components/PageNav.jsx'
import Section from '../components/Section.jsx'
import Steps from '../components/Steps.jsx'
import {
  naoFacaPicada,
  passosPicada,
  sinaisAtencao,
  sinaisCriancas,
  sintomasLocais,
} from '../data/emergencia.js'
import { canaisMunicipais, emergenciaNacional } from '../data/atendimento.js'
import { pathOf } from '../data/navigation.js'

export default function Picada() {
  return (
    <>
      <PageHeader eyebrow="Emergência" icon={Siren} title="Fui picado: o que fazer?" />

      <div className="emergency-banner" role="alert">
        <span className="emergency-banner__icon" aria-hidden="true">
          <HeartPulse size={24} strokeWidth={2.2} />
        </span>
        <div>
          <p className="emergency-banner__title">
            Procure atendimento médico imediatamente. Em urgência, ligue 192 (SAMU) ou 193
            (Bombeiros).
          </p>
          <p className="emergency-banner__text">
            Esse é o passo mais importante e não deve ser adiado por nenhum outro. Crianças até 10
            anos precisam de atendimento o mais rápido possível.
          </p>
        </div>
      </div>

      <Section title="O que fazer" icon={ListOrdered}>
        <Steps items={passosPicada} variant="danger" />
      </Section>

      <Section title="O que não fazer" icon={Ban}>
        <div className="card card--plain">
          <ul className="check-list check-list--danger">
            {naoFacaPicada.map((item) => (
              <li key={item}>
                <Ban size={16} strokeWidth={2.3} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="section__hint" style={{ marginTop: 'var(--sp-3)' }}>
          Essas condutas não reduzem o efeito do veneno e podem agravar a lesão ou atrasar o
          atendimento.
        </p>
      </Section>

      <Section title="Sinais e sintomas" icon={Siren}>
        <p className="section__text" style={{ marginBottom: 'var(--sp-4)' }}>
          {sintomasLocais}
        </p>

        <Alert variant="danger" title="Sinais de alerta — podem surgir de minutos a poucas horas depois">
          <ul style={{ marginTop: 'var(--sp-2)' }}>
            {sinaisAtencao.map((sinal) => (
              <li key={sinal}>{sinal}</li>
            ))}
          </ul>
        </Alert>

        <div style={{ marginTop: 'var(--sp-4)' }}>
          <Alert variant="warning" title="Em crianças" icon={Baby}>
            {sinaisCriancas}
          </Alert>
        </div>
      </Section>

      <Section title="Por que crianças e idosos merecem atenção especial" icon={Baby}>
        <p className="section__text">
          Crianças são o grupo mais suscetível ao envenenamento grave. O estado de São Paulo
          registrou 53 mortes por escorpião entre 2016 e 2022, 47 delas em crianças de até 10 anos.
          A Prefeitura de Cotia também reforça atenção extra com idosos.
        </p>
      </Section>

      <Section title="Sobre o soro" icon={Syringe}>
        <p className="section__text">
          O tratamento específico é o soro antiescorpiônico, aplicado em hospital sob supervisão
          médica. Nem todo caso exige soro: quem avalia é a equipe de saúde. O atendimento pelo SUS
          é gratuito.
        </p>
      </Section>

      <Section title="Contatos de emergência" icon={Phone}>
        <div className="grid grid--2">
          {emergenciaNacional.map((item) => (
            <article className="card" key={item.nome}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--sp-3)',
                }}
              >
                <h3 className="card__title" style={{ marginBottom: 0 }}>
                  <Phone size={16} strokeWidth={2.2} aria-hidden="true" />
                  {item.nome}
                </h3>
                <Badge tone="danger">Nacional</Badge>
              </div>
              <p
                style={{
                  margin: '10px 0 4px',
                  fontSize: '1.75rem',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: 'var(--ink-strong)',
                }}
              >
                {item.numero}
              </p>
              <p className="card__text">{item.descricao}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Canais oficiais de Cotia" icon={Stethoscope}>
        <p className="section__text" style={{ marginBottom: 'var(--sp-4)' }}>
          Contatos publicados apenas depois de confirmados em fonte oficial. Nenhum telefone ou
          endereço foi presumido.
        </p>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Canal</th>
                <th scope="col">Contato</th>
                <th scope="col">Situação</th>
              </tr>
            </thead>
            <tbody>
              {canaisMunicipais.map((canal) => (
                <tr key={canal.nome}>
                  <th scope="row" style={{ fontWeight: 600 }}>
                    {canal.nome}
                  </th>
                  <td className={canal.valor ? '' : 'is-placeholder'}>
                    {canal.valor || 'A preencher'}
                  </td>
                  <td>
                    {canal.valor ? (
                      <Badge tone="green">Confirmado</Badge>
                    ) : (
                      <Badge tone="warning">Aguardando dado oficial</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="btn-row">
          <Link to={pathOf('atendimento')} className="btn btn--danger">
            <Stethoscope size={16} strokeWidth={2.2} aria-hidden="true" />
            Ver onde procurar atendimento
          </Link>
          <Link to={pathOf('faq')} className="btn btn--secondary">
            Perguntas frequentes
          </Link>
        </div>
      </Section>

      <Alert variant="info" title="Aviso">
        Este conteúdo tem caráter educativo e não substitui a avaliação de um profissional de
        saúde. Em qualquer situação de dúvida, procure atendimento.
      </Alert>

      <PageNav ids={['atendimento', 'encontrei', 'fontes']} />
    </>
  )
}
