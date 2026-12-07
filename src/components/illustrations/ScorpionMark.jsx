/**
 * Marca do portal: silhueta de escorpião em traço, usada no menu lateral.
 * Vetorial para não depender da fonte de emoji do sistema.
 */
export default function ScorpionMark({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* corpo */}
      <path d="M8.2 12h4.6" />
      <path d="M8.2 10.2h4.6" />
      <path d="M8.2 13.8h4.6" />
      {/* cauda */}
      <path d="M12.8 12c2.6 0 4.4-1.2 5.2-3.2.6-1.6.2-3-1-3.6" />
      {/* ferrão */}
      <path d="M16.6 4.6c.7.3 1.2 1 1.4 1.9" />
      {/* pinças */}
      <path d="M8.2 10.6 5.4 8.8M5.4 8.8 3.4 9.4M5.4 8.8l-.5-2" />
      <path d="M8.2 13.4 5.4 15.2M5.4 15.2l-2-.6M5.4 15.2l-.5 2" />
      {/* pernas */}
      <path d="M9.3 10.2 8.6 7.8M11.4 10.2l.2-2.4" />
      <path d="M9.3 13.8l-.7 2.4M11.4 13.8l.2 2.4" />
    </svg>
  )
}
