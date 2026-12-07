/* =========================================================
   Dados de atendimento.

   ATENÇÃO À EQUIPE DE CONTEÚDO
   ---------------------------------------------------------
   Nenhum endereço, telefone ou horário municipal foi preenchido
   com dado inventado. Os campos vazios ficam assim de propósito
   e a interface os exibe como "A confirmar com a fonte oficial".

   Preenchidos em 19/10/2026 a partir do Pacote de Conteúdo da
   Equipe 3 (fonte F3 — Prefeitura de Cotia, 17/09/2026):
   - Hospital Regional de Cotia como referência para peçonhentos;
   - telefone e e-mail da Vigilância Ambiental.
   Endereço, telefone e horário do hospital, situação do soro,
   horário da Vigilância e número do CIATox seguem pendentes.

   Para publicar, preencha os campos e marque `verificado: true`.
   ========================================================= */

import { VIGILANCIA_AMBIENTAL } from './emergencia.js'

/** Unidades de atendimento em Cotia. */
export const unidades = [
  {
    id: 'hospital-regional',
    nome: 'Hospital Regional de Cotia',
    tipo: 'Referência na região para acidentes com animais peçonhentos (Prefeitura, 17/09/2026)',
    endereco: '',
    telefone: '',
    horario: '',
    mapsQuery: 'Hospital Regional de Cotia SP',
    verificado: false,
  },
  {
    id: 'vigilancia-ambiental',
    nome: 'Vigilância Ambiental de Cotia',
    tipo: 'Avisos de escorpião, inspeção do local (inclusive à noite) e orientação',
    endereco: '',
    telefone: VIGILANCIA_AMBIENTAL.telefone,
    email: VIGILANCIA_AMBIENTAL.email,
    horario: '',
    mapsQuery: 'Vigilância Ambiental Cotia SP',
    verificado: false,
  },
  {
    id: 'upa',
    nome: 'Unidade de Pronto Atendimento (UPA)',
    tipo: 'Urgência e emergência',
    endereco: '',
    telefone: '',
    horario: '',
    mapsQuery: 'UPA Cotia SP',
    verificado: false,
  },
  {
    id: 'ubs-referencia',
    nome: 'Unidade Básica de Saúde de referência',
    tipo: 'Atenção primária e orientação',
    endereco: '',
    telefone: '',
    horario: '',
    mapsQuery: 'UBS Cotia SP',
    verificado: false,
  },
  {
    id: 'vigilancia-sanitaria',
    nome: 'Vigilância Sanitária Municipal',
    tipo: 'Denúncias de terrenos e acúmulo de entulho',
    endereco: '',
    telefone: '',
    horario: '',
    mapsQuery: 'vigilância sanitária Cotia SP',
    verificado: false,
  },
  {
    id: 'secretaria-saude',
    nome: 'Secretaria Municipal de Saúde',
    tipo: 'Informações gerais e encaminhamentos',
    endereco: '',
    telefone: '',
    horario: '',
    mapsQuery: 'Secretaria Municipal de Saúde Cotia SP',
    verificado: false,
  },
]

/** Outros contatos da Prefeitura (atendimento administrativo, não de saúde).
    Repassados pela equipe em 02/12/2026. */
export const contatosPrefeitura = [
  {
    id: 'prefeitura-gabinete',
    nome: 'Prefeitura de Cotia — Gabinete',
    tipo: 'Informações gerais da Prefeitura',
    endereco: 'Av. Prof. Manoel José Pedroso, 1347 – Jardim Nomura, CEP 06717-900',
    telefone: '(11) 4616-0466',
    horario: 'Segunda a sexta, das 8h às 17h',
    verificado: true,
  },
  {
    id: 'cac',
    nome: 'CAC — Centro Administrativo de Cotia',
    tipo: 'Procon-SP e secretarias municipais',
    endereco: 'Rua Jorge Caixe, 306A – Jardim Nomura, CEP 06716-900',
    telefone: '(11) 4616-0466 (ramal 7468)',
    horario: 'Segunda a sexta, das 9h às 16h (Procon-SP) e das 8h às 17h (demais setores)',
    verificado: true,
  },
  {
    id: 'procon-caucaia',
    nome: 'Procon-SP — Caucaia do Alto',
    tipo: 'Atendimento ao consumidor',
    endereco: 'Rua Manoel Ferraz de Almeida, 38 – Caucaia do Alto, Cotia',
    telefone: '(11) 4242-3759',
    horario: 'Segunda a sexta, das 9h às 16h',
    verificado: true,
  },
  {
    id: 'cit',
    nome: 'CIT — Centro Integrado Tributário',
    tipo: 'Atendimento tributário (IPTU, taxas)',
    endereco: 'Av. Benedito Isaac Pires, 35 (térreo) – Pq. Dom Henrique, CEP 06716-300',
    telefone: '(11) 4616-8522',
    horario: 'Segunda a sexta, das 8h às 17h',
    verificado: true,
  },
  {
    id: 'cit-granja-viana',
    nome: 'CIT — Polo Granja Viana',
    tipo: 'Atendimento tributário (IPTU, taxas)',
    endereco: 'Av. Denne, 163 – Parque São George, Granja Viana, Cotia',
    telefone: '(11) 4702-3964',
    horario: 'Segunda a sexta, das 8h às 17h',
    verificado: true,
  },
  {
    id: 'cit-caucaia',
    nome: 'CIT — Polo Caucaia do Alto',
    tipo: 'Atendimento tributário (IPTU, taxas)',
    endereco: 'Av. Roque Celestino Pires, 1204 – Caucaia do Alto, Cotia',
    telefone: '(11) 4243-9537',
    horario: 'Segunda a sexta, das 8h às 17h',
    verificado: true,
  },
  {
    id: 'ouvidoria',
    nome: 'Ouvidoria Geral do Município',
    tipo: 'Reclamações, sugestões e denúncias sobre serviços municipais',
    endereco: 'Av. Benedito Isaac Pires, 35 (4º andar) – Pq. Dom Henrique, CEP 06716-300',
    telefone: '(11) 4616-0466 (ramais 2514 / 2515)',
    horario: 'Segunda a sexta, das 8h às 17h',
    verificado: true,
  },
  {
    id: 'defesa-civil',
    nome: 'Defesa Civil',
    tipo: 'Situações de risco em imóveis e áreas públicas',
    endereco: 'Rua Turmalina, 39 – Jardim Nomura, CEP 06717-085',
    telefone: '(11) 4614-4091',
    horario: 'Plantão / expediente municipal',
    verificado: true,
  },
  {
    id: 'gcm',
    nome: 'Guarda Civil Municipal (CECOM)',
    tipo: 'Segurança e emergências municipais',
    endereco: 'Av. Dr. Odair Pacheco Pedroso, 821 – Quinta dos Angicos, Cotia',
    telefone: '153 / (11) 4616-2835',
    horario: '24 horas (emergências)',
    verificado: true,
  },
]

/** Números nacionais de emergência (fonte F1 — Ministério da Saúde). */
export const emergenciaNacional = [
  {
    nome: 'SAMU',
    numero: '192',
    descricao: 'Serviço de Atendimento Móvel de Urgência.',
  },
  {
    nome: 'Corpo de Bombeiros',
    numero: '193',
    descricao: 'Resgate e atendimento pré-hospitalar.',
  },
]

/** Canais municipais e de apoio. `valor` vazio = aguardando confirmação oficial. */
export const canaisMunicipais = [
  { nome: 'Vigilância Ambiental — telefone', valor: VIGILANCIA_AMBIENTAL.telefone },
  { nome: 'Vigilância Ambiental — e-mail', valor: VIGILANCIA_AMBIENTAL.email },
  { nome: 'Vigilância Ambiental — horário de atendimento', valor: '' },
  { nome: 'Hospital Regional de Cotia — endereço, telefone e soro', valor: '' },
  { nome: 'Centro de Informação e Assistência Toxicológica (CIATox) da região', valor: '' },
  { nome: 'Lista estadual de unidades com soro (CVE-SP)', valor: '' },
]

/** Orientação de triagem: para onde ir em cada situação. */
export const triagem = [
  {
    situacao: 'Houve picada',
    acao: 'Procure atendimento médico imediatamente ou ligue 192. O Hospital Regional de Cotia é a referência na região para acidentes com animais peçonhentos.',
    tom: 'danger',
  },
  {
    situacao: 'Escorpião encontrado, sem picada',
    acao: `Avise a Vigilância Ambiental de Cotia: ${VIGILANCIA_AMBIENTAL.telefone} ou ${VIGILANCIA_AMBIENTAL.email}.`,
    tom: 'warning',
  },
  {
    situacao: 'Terreno baldio ou entulho acumulado',
    acao: 'Peça a limpeza ao proprietário ou à Prefeitura — pelo menos uma faixa de um a dois metros junto às casas.',
    tom: 'info',
  },
  {
    situacao: 'Dúvidas toxicológicas',
    acao: 'O Ministério da Saúde recomenda contatar o Centro de Informação e Assistência Toxicológica (CIATox) da sua região. Número a confirmar.',
    tom: 'green',
  },
]
