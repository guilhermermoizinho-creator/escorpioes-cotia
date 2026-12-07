/** Cabeçalho padrão das páginas: etiqueta, título e texto de apoio. */
export default function PageHeader({ eyebrow, icon: Icon, title, lead, children }) {
  return (
    <header className="page-header">
      {eyebrow && (
        <p className="page-header__eyebrow">
          {Icon && <Icon size={13} strokeWidth={2.4} aria-hidden="true" />}
          {eyebrow}
        </p>
      )}
      <h1>{title}</h1>
      {lead && <p className="page-header__lead">{lead}</p>}
      {children}
    </header>
  )
}
