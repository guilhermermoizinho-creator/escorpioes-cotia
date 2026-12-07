import { AlertTriangle, CheckCircle2, Info, ShieldAlert } from 'lucide-react'

const ICONS = {
  info: Info,
  warning: AlertTriangle,
  danger: ShieldAlert,
  success: CheckCircle2,
}

/** Caixa de aviso com variantes semânticas. */
export default function Alert({ variant = 'info', title, children, icon }) {
  const Icon = icon ?? ICONS[variant] ?? Info
  return (
    <div className={`alert alert--${variant}`} role={variant === 'danger' ? 'alert' : undefined}>
      <span className="alert__icon" aria-hidden="true">
        <Icon size={19} strokeWidth={2.1} />
      </span>
      <div>
        {title && <p className="alert__title">{title}</p>}
        <div className="alert__text">{children}</div>
      </div>
    </div>
  )
}
