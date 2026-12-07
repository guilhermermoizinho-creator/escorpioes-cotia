import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowRight,
  Ban,
  LifeBuoy,
  ListOrdered,
  Stethoscope,
} from 'lucide-react'

import Alert from '../components/Alert.jsx'
import Modal from '../components/Modal.jsx'
import PageHeader from '../components/PageHeader.jsx'
import PageNav from '../components/PageNav.jsx'
import Section from '../components/Section.jsx'
import Steps from '../components/Steps.jsx'
import { VIGILANCIA_AMBIENTAL, passosEncontrei } from '../data/emergencia.js'
import { pathOf } from '../data/navigation.js'

const naoFaca = [
  'Não toque no animal, nem mesmo com luvas comuns.',
  'Não use inseticida ou outro produto químico para eliminá-lo.',
  'Não tente capturá-lo sozinho nem se não se sentir seguro.',
  'Não deixe o local sem verificar se há crianças ou animais por perto.',
]

export default function Encontrei() {
  const [orientacaoAberta, setOrientacaoAberta] = useState(false)

  return (
    <>
      <PageHeader
        eyebrow="Situação em andamento"
        icon={AlertTriangle}
        title="Encontrei um escorpião"
        lead="Na maior parte dos casos não há urgência médica — há urgência de cuidado. Siga os passos abaixo, na ordem, e mantenha a calma."
      />

      <Alert variant="warning" title="Antes de tudo">
        Se alguém já foi picado, não siga esta página.{' '}
        <Link to={pathOf('picada')}>Vá direto para as orientações de emergência</Link>.
      </Alert>

      <Section title="Passo a passo" icon={ListOrdered}>
        <Steps items={passosEncontrei} />

        <div className="btn-row">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => setOrientacaoAberta(true)}
          >
            <LifeBuoy size={16} strokeWidth={2.2} aria-hidden="true" />
            Preciso de orientação
          </button>
          <Link to={pathOf('atendimento')} className="btn btn--secondary">
            <Stethoscope size={16} strokeWidth={2.2} aria-hidden="true" />
            Ver canais de atendimento
          </Link>
        </div>
      </Section>

      <Section title="O que não fazer" icon={Ban}>
        <div className="card card--plain">
          <ul className="check-list check-list--danger">
            {naoFaca.map((item) => (
              <li key={item}>
                <Ban size={16} strokeWidth={2.3} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="Depois que o animal for retirado" icon={ArrowRight}>
        <div className="grid grid--2">
          <article className="card">
            <h3 className="card__title">Inspecione o entorno</h3>
            <p className="card__text">
              Onde apareceu um, pode haver outros. Verifique frestas, ralos, rodapés, atrás de
              móveis e áreas externas próximas ao ponto onde o animal foi visto.
            </p>
          </article>
          <article className="card">
            <h3 className="card__title">Corrija a condição que atraiu</h3>
            <p className="card__text">
              Vede a fresta, feche o ralo, remova o entulho. Sem essa etapa, a situação tende a se
              repetir nas semanas seguintes.
            </p>
          </article>
          <article className="card">
            <h3 className="card__title">Avise a vizinhança</h3>
            <p className="card__text">
              Escorpiões circulam entre imóveis pela rede de esgoto e por terrenos vizinhos. O
              alerta permite que outras residências também façam a verificação.
            </p>
          </article>
          <article className="card">
            <h3 className="card__title">Registre a ocorrência</h3>
            <p className="card__text">
              O aviso à Vigilância Ambiental ({VIGILANCIA_AMBIENTAL.telefone}) ajuda a identificar
              os bairros com mais ocorrências e orienta as ações de controle na região.
            </p>
          </article>
        </div>
      </Section>

      <Modal
        open={orientacaoAberta}
        onClose={() => setOrientacaoAberta(false)}
        title="Preciso de orientação"
        footer={
          <>
            <Link
              to={pathOf('atendimento')}
              className="btn btn--primary"
              onClick={() => setOrientacaoAberta(false)}
            >
              <Stethoscope size={16} strokeWidth={2.2} aria-hidden="true" />
              Ir para atendimento em Cotia
            </Link>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => setOrientacaoAberta(false)}
            >
              Fechar
            </button>
          </>
        }
      >
        <p>
          <strong>Se houve picada:</strong> procure atendimento médico imediatamente. Em urgência,
          ligue SAMU 192 ou Bombeiros 193.
        </p>
        <p>
          <strong>Se o animal ainda está no imóvel:</strong> não toque nele, afaste crianças e
          animais de estimação e avise a Vigilância Ambiental de Cotia pelo telefone{' '}
          <strong>{VIGILANCIA_AMBIENTAL.telefone}</strong> ou pelo e-mail{' '}
          <strong>{VIGILANCIA_AMBIENTAL.email}</strong>.
        </p>
        <p>
          <strong>Ao acionar o serviço, tenha em mãos:</strong>
        </p>
        <ul>
          <li>endereço completo e ponto de referência;</li>
          <li>cômodo ou local exato onde o animal foi visto;</li>
          <li>data e horário da observação;</li>
          <li>se o animal está contido ou se ainda circula livremente;</li>
          <li>se há crianças, idosos ou pessoas acamadas no imóvel.</li>
        </ul>
        <p className="is-placeholder">
          O horário de atendimento da Vigilância Ambiental ainda está sendo confirmado com a
          Prefeitura.
        </p>
      </Modal>

      <PageNav ids={['picada', 'atendimento', 'prevencao']} />
    </>
  )
}
