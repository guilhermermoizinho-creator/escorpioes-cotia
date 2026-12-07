import { fmt } from '../../data/dados.js'

/** Tooltip compartilhado pelos gráficos, com formatação pt-BR. */
export default function ChartTooltip({ active, payload, label, suffix = '' }) {
  if (!active || !payload?.length) return null

  return (
    <div className="chart-tooltip">
      {label !== undefined && <p className="chart-tooltip__label">{label}</p>}
      {payload.map((entry) => (
        <p className="chart-tooltip__row" key={entry.dataKey ?? entry.name}>
          <span
            className="chart-legend__swatch"
            style={{ background: entry.color ?? entry.fill }}
            aria-hidden="true"
          />
          {entry.name}
          <strong>
            {fmt.format(entry.value)}
            {suffix}
          </strong>
        </p>
      ))}
    </div>
  )
}
