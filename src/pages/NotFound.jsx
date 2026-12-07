import { Compass } from 'lucide-react'

import PageHeader from '../components/PageHeader.jsx'
import PageNav from '../components/PageNav.jsx'
import { navigation } from '../data/navigation.js'
import LinkCard from '../components/LinkCard.jsx'
import Section from '../components/Section.jsx'

export default function NotFound() {
  return (
    <>
      <PageHeader
        eyebrow="Página não encontrada"
        icon={Compass}
        title="Não encontramos esta página"
        lead="O endereço acessado não existe ou foi movido. Use os atalhos abaixo para continuar a navegação."
      />

      <Section>
        <div className="grid grid--3">
          {navigation.slice(0, 6).map((item) => (
            <LinkCard
              key={item.id}
              to={item.path}
              icon={item.icon}
              title={item.label}
              text={item.description}
              cue="Acessar"
            />
          ))}
        </div>
      </Section>

      <PageNav ids={['inicio']} label="Voltar" />
    </>
  )
}
