import { FileWarning } from 'lucide-react'

/**
 * Faixa que identifica, sem ambiguidade, conteúdo que ainda
 * aguarda dado oficial ou que é apenas demonstrativo.
 */
export default function PlaceholderNote({ children }) {
  return (
    <p className="placeholder-note">
      <FileWarning size={16} strokeWidth={2.1} aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
