/**
 * Moldura padrão de um gráfico: título, subtítulo, área do gráfico
 * e legenda manual (identidade nunca depende só da cor).
 * `legend`: [{ label, color }]
 */
export default function ChartCard({ title, subtitle, legend, children }) {
  return (
    <figure className="chart-card" style={{ margin: 0 }}>
      <figcaption className="chart-card__head">
        <p className="chart-card__title">{title}</p>
        {subtitle && <p className="chart-card__sub">{subtitle}</p>}
      </figcaption>

      <div className="chart-card__body">{children}</div>

      {legend?.length > 0 && (
        <div className="chart-legend">
          {legend.map((item) => (
            <span className="chart-legend__item" key={item.label}>
              <span
                className="chart-legend__swatch"
                style={{ background: item.color }}
                aria-hidden="true"
              />
              {item.label}
            </span>
          ))}
        </div>
      )}
    </figure>
  )
}
