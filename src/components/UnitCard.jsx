import { Clock, Mail, MapPin, Phone, Stethoscope } from 'lucide-react'

import Badge from './Badge.jsx'

const PLACEHOLDER = 'A confirmar com a fonte oficial'

function Field({ icon: Icon, label, value }) {
  const pending = !value
  return (
    <li>
      <Icon size={15} strokeWidth={2.1} aria-hidden="true" />
      <div>
        <span className="unit-card__label">{label}</span>
        <span className={pending ? 'is-placeholder' : 'unit-card__value'}>
          {value || PLACEHOLDER}
        </span>
      </div>
    </li>
  )
}

/**
 * Card de unidade de atendimento.
 * Campos vazios aparecem explicitamente como pendentes de dado oficial.
 */
export default function UnitCard({ unit }) {
  const { nome, endereco, telefone, email, horario, tipo, mapsQuery, verificado } = unit
  const query = mapsQuery || (endereco ? `${nome}, ${endereco}` : `${nome}, Cotia, SP`)
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

  return (
    <article className="unit-card">
      <div className="unit-card__head">
        <h3 className="unit-card__name">{nome}</h3>
        {verificado ? (
          <Badge tone="green">Verificado</Badge>
        ) : (
          <Badge tone="warning">Dados pendentes</Badge>
        )}
      </div>

      <ul className="unit-card__list">
        <Field icon={Stethoscope} label="Tipo de atendimento" value={tipo} />
        <Field icon={MapPin} label="Endereço" value={endereco} />
        <Field icon={Phone} label="Telefone" value={telefone} />
        {email !== undefined && <Field icon={Mail} label="E-mail" value={email} />}
        <Field icon={Clock} label="Horário" value={horario} />
      </ul>

      <div className="unit-card__actions">
        <a
          className="btn btn--secondary btn--sm btn--block"
          href={mapsUrl}
          target="_blank"
          rel="noreferrer noopener"
        >
          <MapPin size={15} strokeWidth={2.2} aria-hidden="true" />
          Ver localização
        </a>
      </div>
    </article>
  )
}
