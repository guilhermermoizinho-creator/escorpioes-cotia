/** Etiqueta curta de estado. `tone`: neutral | green | danger | warning | info */
export default function Badge({ tone = 'neutral', icon: Icon, children }) {
  return (
    <span className={`badge${tone !== 'neutral' ? ` badge--${tone}` : ''}`}>
      {Icon && <Icon size={12} strokeWidth={2.4} aria-hidden="true" />}
      {children}
    </span>
  )
}
