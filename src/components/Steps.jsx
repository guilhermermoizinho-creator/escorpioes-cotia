/**
 * Passo a passo vertical numerado.
 * `items`: [{ title, text, icon }]
 * `variant`: "default" | "danger"
 */
export default function Steps({ items, variant = 'default' }) {
  return (
    <ol className={`steps${variant === 'danger' ? ' steps--danger' : ''}`}>
      {items.map((item, index) => {
        const Icon = item.icon
        return (
          <li className="steps__item" key={item.title}>
            <span className="steps__marker" aria-hidden="true">
              {index + 1}
            </span>
            <div className="steps__body">
              <h3 className="steps__title">
                {Icon && <Icon size={16} strokeWidth={2.2} aria-hidden="true" />}
                {item.title}
              </h3>
              <p className="steps__text">{item.text}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
