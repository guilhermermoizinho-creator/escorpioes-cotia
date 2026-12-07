/* =========================================================
   Fontes, órgãos oficiais e controle de atualização.

   As URLs abaixo ficam vazias até serem confirmadas pela equipe
   responsável. A interface identifica claramente o que está pendente.
   ========================================================= */

/** Data da última revisão do conteúdo (formato de exibição pt-BR). */
export const ULTIMA_ATUALIZACAO = '07/12/2026'

/** Versão do conteúdo publicado. */
export const VERSAO_CONTEUDO = '1.3'

/** Órgãos oficiais de referência. */
export const orgaos = [
  {
    nome: 'Ministério da Saúde',
    descricao:
      'Diretrizes nacionais de vigilância e manejo de acidentes por animais peçonhentos.',
    url: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/acidentes-por-escorpioes',
    escopo: 'Federal',
  },
  {
    nome: 'Secretaria de Estado da Saúde de São Paulo',
    descricao: 'Normas estaduais, rede de atendimento e boletins epidemiológicos.',
    url: '',
    escopo: 'Estadual',
  },
  {
    nome: 'Instituto Butantan',
    descricao: 'Referência em animais peçonhentos, identificação e produção de soros.',
    url: '',
    escopo: 'Estadual',
  },
  {
    nome: 'Prefeitura Municipal de Cotia — Secretaria de Saúde',
    descricao: 'Rede municipal de atendimento, vigilância ambiental e controle de zoonoses.',
    url: 'https://cotia.sp.gov.br/',
    escopo: 'Municipal',
  },
]

/** Referências utilizadas na redação do conteúdo — registro de fontes F1 a F8
    do Pacote de Conteúdo da Equipe 3, consultadas em 19/10/2026. */
export const referencias = [
  {
    titulo: 'F1 · Acidentes por escorpiões (Saúde de A a Z)',
    origem: 'Ministério da Saúde',
    url: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/acidentes-por-escorpioes',
    observacao: 'Espécies, sintomas, soro, prevenção, SAMU e Bombeiros.',
  },
  {
    titulo: 'F2 · Cartilha “Com escorpião não se brinca” (2022)',
    origem: 'SES-SP / Centro de Vigilância Epidemiológica',
    url: 'https://www.saude.sp.gov.br/resources/cve-centro-de-vigilancia-epidemiologica/areas-de-vigilancia/doencas-de-transmissao-por-vetores-e-zoonoses/escorpioes-material-de-apoio/ebook_comescorpiaonaosebrinca12-07-22.pdf',
    observacao: 'Primeiros socorros, crianças, captura segura, sazonalidade e gratuidade no SUS.',
  },
  {
    titulo: 'F3 · “Referência em manejo de escorpiões, Cotia sedia treinamento” (17/09/2026)',
    origem: 'Prefeitura de Cotia',
    url: 'https://cotia.sp.gov.br/referencia-em-manejo-de-escorpioes-cotia-sedia-treinamento/',
    observacao: 'Contato da Vigilância Ambiental, hospital de referência e dados de 2026.',
  },
  {
    titulo: 'F4 · “Apenas neste ano, Cotia registrou três acidentes…” (2023)',
    origem: 'Prefeitura de Cotia',
    url: 'https://cotia.sp.gov.br/apenas-neste-ano-cotia-registrou-tres-acidentes-com-escorpioes-saude-alerta-sobre-cuidados-3/',
    observacao: 'Espécies por região (dado antigo) e cuidados no quintal.',
  },
  {
    titulo: 'F5 · “Zoonoses alerta sobre cuidados para evitar acidentes com escorpiões”',
    origem: 'Prefeitura de Cotia (data a confirmar)',
    url: 'https://cotia.sp.gov.br/zoonoses-alerta-sobre-cuidados-para-evitar-acidentes-com-escorpioes/',
    observacao: 'Dedetização não indicada.',
  },
  {
    titulo: 'F6 · “Veja orientações sobre prevenção e cuidados com escorpiões”',
    origem: 'Agência SP — Governo do Estado',
    url: 'https://www.agenciasp.sp.gov.br/saude/como-lidar-com-escorpioes-veja-orientacoes/',
    observacao: 'Captura segura e não uso de inseticida.',
  },
  {
    titulo: 'F7 · Plano de Análise e Resultados da Equipe 2 — Sprint 3 (13/11/2026)',
    origem: 'Documento interno do projeto',
    url: '',
    observacao:
      'Indicadores I01 a I13: sazonalidade, clima, atendimento, soro, taxas por 100 mil habitantes, perfil e limites de interpretação.',
  },
  {
    titulo: 'F8 · Acidentes por escorpião',
    origem: 'Secretaria de Saúde do Paraná',
    url: 'https://www.saude.pr.gov.br/Pagina/Acidentes-por-Escorpiao',
    observacao:
      'Não aplicar substâncias no local. Órgão de outro estado: buscar equivalente paulista.',
  },
]

/** Registro de alterações do portal. */
export const historico = [
  {
    data: '07/12/2026',
    versao: '1.3',
    descricao:
      'Portal publicado no GitHub Pages. Conheça: ilustrações das três espécies (T. serrulatus, T. bahiensis e T. stigmurus) com dicas de como reconhecer cada uma, a pedido da professora. Atendimento: nova seção com endereço, telefone e horário da Prefeitura, do CAC, do Procon-SP de Caucaia do Alto, do CIT (sede e polos Granja Viana e Caucaia do Alto), da Ouvidoria, da Defesa Civil e da Guarda Civil Municipal. Fontes: links do IBGE (Cidades e Estados e tabela 9514 do SIDRA).',
  },
  {
    data: '16/11/2026',
    versao: '1.2',
    descricao:
      'Portal Beta (Sprint 3). A página Dados de Cotia passa a ter o painel com filtros da Equipe 4 embutido no próprio portal (sem precisar de Python; a versão em Streamlit fica como apoio), com a base GOLD de 22/10/2026 tratada pela Equipe 2 (2016 a 01/09/2026): recorte por residência (moradores de Cotia, 72 casos; 13 municípios, 6.893 casos), filtros de período, sexo e faixa etária, taxas por 100 mil habitantes (geral e de 0 a 9 anos), raça/cor, escolaridade e gravidade por faixa etária, com "Sem informação" visível, 2026 em cinza e regra mínima de 20 casos para proteger a privacidade. Gravidade, soro e óbito não aparecem só para Cotia. Títulos falam em pessoas picadas, a pedido dos participantes do primeiro teste com usuários (12 e 13/11/2026). Textos ajustados ao checklist da Equipe 3 (15/11/2026).',
  },
  {
    data: '19/10/2026',
    versao: '1.1',
    descricao:
      'Painel de dados atualizado com a base SINAN refinada (62 notificações, 2020–2026). Novos gráficos de estações do ano, residência × local do acidente e soro por classificação do caso; gravidade e óbito deixam de ser destacados por não terem variação nos dados. Textos de Início, Conheça, Prevenção, Encontrei, Fui picado, Atendimento e Perguntas frequentes revisados com o Pacote de Conteúdo da Equipe 3, incluindo o contato da Vigilância Ambiental e as fontes F1 a F8.',
  },
  {
    data: '21/09/2026',
    versao: '1.0',
    descricao:
      'Publicação da estrutura inicial do portal, com as páginas de prevenção, identificação, primeiros cuidados, atendimento, painel de dados e perguntas frequentes.',
  },
]

/** Itens pendentes antes da publicação definitiva. */
/** Bases de dados usadas no painel. */
export const basesDeDados = [
  {
    titulo: 'SINAN — Notificações de acidente por escorpião (base GOLD de 22/10/2026)',
    origem: 'Ministério da Saúde / Equipe 1 (consolidação) e Equipe 2 (tratamento)',
    url: '',
    observacao:
      '7.181 notificações recebidas; 7.167 após remover acidentes anteriores a 2016 e duplicatas. Na página "Dados de Cotia": 6.893 casos de pessoas que moram em 13 municípios da região (72 em Cotia), de 2016 a 01/09/2026. O painel usa só tabelas agregadas. A série de 2026 está aberta, sujeita a notificações tardias.',
  },
  {
    titulo: 'INMET — Estação automática A755 (Barueri/SP)',
    origem: 'Instituto Nacional de Meteorologia',
    url: '',
    observacao:
      'Série diária de 01/01/2016 a 31/08/2026 (temperatura média, umidade e chuva), com o dia em horário universal (UTC). Estação de referência mais próxima de Cotia, usada como aproximação regional. A chuva não foi medida em 1.350 dias.',
  },
  {
    titulo: 'IBGE — Censo Demográfico 2022',
    origem: 'Instituto Brasileiro de Geografia e Estatística',
    url: 'https://www.ibge.gov.br/cidades-e-estados',
    rotulo: 'IBGE Cidades e Estados',
    extras: [
      {
        url: 'https://sidra.ibge.gov.br/tabela/9514',
        rotulo: 'SIDRA — Tabela 9514 (população por idade e sexo)',
      },
    ],
    observacao:
      'População total e de 0 a 9 anos de cada município, usada nas taxas por 100 mil habitantes (2016–2025). A população de 0 a 9 anos de Cotia (38.011) veio da Equipe 2, a partir da tabela 9514 do SIDRA (Censo 2022).',
  },
]

export const pendencias = [
  'Hospital Regional de Cotia: confirmar endereço, telefone, horário e disponibilidade atual do soro.',
  'Vigilância Ambiental: confirmar o horário de atendimento e como entregar um animal capturado (a orientação da Prefeitura de 2023 citava frasco com álcool).',
  'Confirmar o número do CIATox da região e se o link da lista estadual de unidades com soro (CVE-SP) continua atualizado.',
  'Fui picado: confirmar em fonte primária (Butantan ou Ministério) a proibição de torniquete, corte e sucção; hoje ela só aparece em imprensa citando o Butantan.',
  'Conheça: a distribuição de espécies por bairro é de 2023 e a terceira espécie (T. stigmurus) segue em investigação.',
  'Gráficos e indicadores da Equipe 2: publicar só depois do "de acordo" da equipe; a taxa pediátrica (card C18) segue suspensa até essa validação.',
  'Não publicar casos_tratados.csv nem o painel em Power BI com dados individuais antes da decisão da professora; o dashboard usa só tabelas agregadas.',
  'Perguntas frequentes: 3 respostas pendentes (atendimento em Cotia, soro em Cotia, posso matar o escorpião) dependem da Prefeitura e do hospital.',
  'Revisão técnica final de toda orientação de saúde por profissional ou docente responsável.',
  'Revisar o conteúdo a cada 6 meses e sempre antes de novembro, mês de pico dos acidentes.',
]
