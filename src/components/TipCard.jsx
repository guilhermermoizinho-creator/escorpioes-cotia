/** Card de recomendação: ícone + título + explicação curta. */
export default function TipCard({ icon: Icon, title, text }) {
  return (
    <article className="tip-card">
      {Icon && (
        <span className="tip-card__icon" aria-hidden="true">
          <Icon size={19} strokeWidth={2} />
        </span>
      )}
      <div>
        <h3 className="tip-card__title">{title}</h3>
        <p className="tip-card__text">{text}</p>
      </div>
    </article>
  )
}
