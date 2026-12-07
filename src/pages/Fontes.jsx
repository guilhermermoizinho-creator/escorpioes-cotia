import {
  BookOpen,
  CalendarClock,
  Database,
  ExternalLink,
  FileText,
  Landmark,
  ListTodo,
} from 'lucide-react'

import Alert from '../components/Alert.jsx'
import Badge from '../components/Badge.jsx'
import PageHeader from '../components/PageHeader.jsx'
import PageNav from '../components/PageNav.jsx'
import PlaceholderNote from '../components/PlaceholderNote.jsx'
import Section from '../components/Section.jsx'
import {
  ULTIMA_ATUALIZACAO,
  VERSAO_CONTEUDO,
  basesDeDados,
  historico,
  orgaos,
  pendencias,
  referencias,
} from '../data/fontes.js'

function LinkOuPendente({ url, rotulo = 'Acessar site oficial' }) {
  if (!url) {
    return <p className="source-item__link is-placeholder">Link a confirmar</p>
  }
  return (
    <a className="source-item__link" href={url} target="_blank" rel="noreferrer noopener">
      {rotulo}
      <ExternalLink size={13} strokeWidth={2.3} aria-hidden="true" />
    </a>
  )
}

export default function Fontes() {
  return (
    <>
      <PageHeader
        eyebrow="Transparência"
        icon={BookOpen}
        title="Fontes e atualização"
        lead="Origem das informações publicadas, órgãos de referência e registro de atualizações do portal."
      />

      <div className="grid grid--3">
        <article className="stat-card">
          <p className="stat-card__head">
            <CalendarClock size={15} strokeWidth={2.2} aria-hidden="true" />
            Última atualização
          </p>
          <p className="stat-card__value" style={{ fontSize: '1.5rem' }}>
            {ULTIMA_ATUALIZACAO}
          </p>
          <p className="stat-card__foot">Revisão do conteúdo editorial.</p>
        </article>

        <article className="stat-card">
          <p className="stat-card__head">
            <FileText size={15} strokeWidth={2.2} aria-hidden="true" />
            Versão do conteúdo
          </p>
          <p className="stat-card__value" style={{ fontSize: '1.5rem' }}>
            {VERSAO_CONTEUDO}
          </p>
          <p className="stat-card__foot">Estrutura inicial do portal.</p>
        </article>

        <article className="stat-card">
          <p className="stat-card__head">
            <ListTodo size={15} strokeWidth={2.2} aria-hidden="true" />
            Pendências
          </p>
          <p className="stat-card__value" style={{ fontSize: '1.5rem' }}>
            {pendencias.length}
          </p>
          <p className="stat-card__foot">Itens a confirmar antes da publicação definitiva.</p>
        </article>
      </div>

      <Section title="Órgãos oficiais" icon={Landmark}>
        <div className="grid grid--2">
          {orgaos.map((orgao) => (
            <article className="source-item" key={orgao.nome}>
              <span className="source-item__icon" aria-hidden="true">
                <Landmark size={17} strokeWidth={2.1} />
              </span>
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 'var(--sp-3)',
                  }}
                >
                  <h3 className="source-item__name">{orgao.nome}</h3>
                  <Badge tone="green">{orgao.escopo}</Badge>
                </div>
                <p className="source-item__desc">{orgao.descricao}</p>
                <LinkOuPendente url={orgao.url} />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        title="Bases de dados do painel"
        icon={Database}
        hint="Séries que alimentam a página Dados de Cotia"
      >
        <div className="grid grid--2">
          {basesDeDados.map((base) => (
            <article className="source-item" key={base.titulo}>
              <span className="source-item__icon" aria-hidden="true">
                <Database size={17} strokeWidth={2.1} />
              </span>
              <div>
                <h3 className="source-item__name">{base.titulo}</h3>
                <p className="source-item__desc">
                  <strong>{base.origem}</strong> — {base.observacao}
                </p>
                <LinkOuPendente url={base.url} rotulo={base.rotulo || 'Acessar base'} />
                {base.extras?.map((extra) => (
                  <div key={extra.url}>
                    <LinkOuPendente url={extra.url} rotulo={extra.rotulo} />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Referências utilizadas" icon={FileText}>
        <div className="grid grid--2">
          {referencias.map((referencia) => (
            <article className="source-item" key={referencia.titulo}>
              <span className="source-item__icon" aria-hidden="true">
                <FileText size={17} strokeWidth={2.1} />
              </span>
              <div>
                <h3 className="source-item__name">{referencia.titulo}</h3>
                <p className="source-item__desc">
                  <strong>{referencia.origem}</strong> — {referencia.observacao}
                </p>
                <LinkOuPendente url={referencia.url} rotulo="Acessar documento" />
              </div>
            </article>
          ))}
        </div>

        <div style={{ marginTop: 'var(--sp-4)' }}>
          <PlaceholderNote>
            Os endereços eletrônicos das fontes serão inseridos após conferência da equipe
            responsável. Edite <code>src/data/fontes.js</code> para preenchê-los.
          </PlaceholderNote>
        </div>
      </Section>

      <Section title="Pendências antes da publicação" icon={ListTodo}>
        <div className="card card--plain">
          <ol style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--ink-muted)' }}>
            {pendencias.map((item) => (
              <li key={item} style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section title="Histórico de atualizações" icon={CalendarClock}>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Data</th>
                <th scope="col">Versão</th>
                <th scope="col" style={{ whiteSpace: 'normal' }}>
                  Descrição
                </th>
              </tr>
            </thead>
            <tbody>
              {historico.map((registro) => (
                <tr key={registro.versao}>
                  <th scope="row" style={{ fontWeight: 600 }}>
                    {registro.data}
                  </th>
                  <td>{registro.versao}</td>
                  <td style={{ whiteSpace: 'normal', minWidth: 280 }}>{registro.descricao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Alert variant="info" title="Sobre o conteúdo">
        O material deste portal tem finalidade educativa e preventiva. Não substitui a avaliação
        de profissionais de saúde nem as orientações oficiais dos órgãos competentes. Em caso de
        divergência, prevalece a informação publicada pelo órgão oficial.
      </Alert>

      <PageNav ids={['atendimento', 'dados', 'faq']} />
    </>
  )
}
