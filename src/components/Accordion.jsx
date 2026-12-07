import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

/**
 * Lista de perguntas expansíveis.
 * `items`: [{ question, answer }] — `answer` pode ser texto ou JSX.
 * Por padrão só um item fica aberto; `allowMultiple` libera vários.
 */
export default function Accordion({ items, allowMultiple = false }) {
  const baseId = useId()
  const [open, setOpen] = useState(() => new Set())

  const toggle = (index) => {
    setOpen((current) => {
      const next = new Set(allowMultiple ? current : [])
      if (current.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = open.has(index)
        const panelId = `${baseId}-panel-${index}`
        const triggerId = `${baseId}-trigger-${index}`

        return (
          <div className={`accordion__item${isOpen ? ' is-open' : ''}`} key={item.question}>
            <h3>
              <button
                type="button"
                id={triggerId}
                className="accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
              >
                <span className="accordion__q">{item.question}</span>
                <ChevronDown
                  className="accordion__chevron"
                  size={18}
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              className="accordion__panel"
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              /* `inert` tira o conteúdo recolhido da ordem de tabulação */
              inert={isOpen ? undefined : ''}
            >
              <div className="accordion__panel-inner">
                <div className="accordion__content">{item.answer}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
