/** Bloco de seção com título opcional, ícone e dica à direita. */
export default function Section({ title, icon: Icon, hint, children, className = '' }) {
  return (
    <section className={`section ${className}`.trim()}>
      {(title || hint) && (
        <div className="section__head">
          {title && (
            <h2 className="section__title">
              {Icon && <Icon size={19} strokeWidth={2.1} aria-hidden="true" />}
              {title}
            </h2>
          )}
          {hint && <p className="section__hint">{hint}</p>}
        </div>
      )}
      {children}
    </section>
  )
}
