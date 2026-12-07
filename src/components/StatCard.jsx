/** Indicador numérico em destaque (número-herói do painel). */
export default function StatCard({ icon: Icon, label, value, unit, foot }) {
  return (
    <article className="stat-card">
      <p className="stat-card__head">
        {Icon && <Icon size={15} strokeWidth={2.2} aria-hidden="true" />}
        {label}
      </p>
      <p className="stat-card__value">
        {value}
        {unit && <span className="stat-card__unit">{unit}</span>}
      </p>
      {foot && <p className="stat-card__foot">{foot}</p>}
    </article>
  )
}
