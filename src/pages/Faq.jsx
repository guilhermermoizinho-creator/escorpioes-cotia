import { ArrowRight, HelpCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

import Accordion from '../components/Accordion.jsx'
import Alert from '../components/Alert.jsx'
import PageHeader from '../components/PageHeader.jsx'
import PageNav from '../components/PageNav.jsx'
import Section from '../components/Section.jsx'
import { perguntas } from '../data/faq.js'
import { navItem } from '../data/navigation.js'

export default function Faq() {
  const items = perguntas.map((pergunta) => {
    const destino = pergunta.link ? navItem(pergunta.link) : null

    return {
      question: pergunta.question,
      answer: (
        <>
          {pergunta.paragraphs.map((texto) => (
            <p key={texto}>{texto}</p>
          ))}
          {destino && (
            <p style={{ marginTop: 'var(--sp-4)' }}>
              <Link to={destino.path} className="btn btn--secondary btn--sm">
                <destino.icon size={15} strokeWidth={2.1} aria-hidden="true" />
                {destino.label}
                <ArrowRight size={14} strokeWidth={2.4} aria-hidden="true" />
              </Link>
            </p>
          )}
        </>
      ),
    }
  })

  return (
    <>
      <PageHeader
        eyebrow="Dúvidas"
        icon={HelpCircle}
        title="Perguntas frequentes"
        lead="Respostas curtas para as dúvidas mais comuns. Cada resposta leva à página com o conteúdo completo."
      />

      <Section>
        <Accordion items={items} />
      </Section>

      <Section>
        <Alert variant="info" title="Não encontrou sua dúvida?">
          O portal está em construção e novas perguntas serão incluídas conforme o retorno da
          população e das equipes de saúde. Sugestões podem ser encaminhadas pelo canal municipal
          indicado na página de atendimento.
        </Alert>
      </Section>

      <PageNav ids={['prevencao', 'encontrei', 'atendimento']} />
    </>
  )
}
