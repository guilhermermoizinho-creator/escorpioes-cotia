import {
  Activity,
  Droplets,
  Eye,
  Moon,
  Ruler,
  Sun,
  Thermometer,
  Utensils,
} from 'lucide-react'

/** Espécies de importância para a saúde em São Paulo (gênero Tityus).
    Fontes F1, F2, F3 do Pacote de Conteúdo da Equipe 3 (19/10/2026). */
export const especies = [
  {
    nome: 'Escorpião-amarelo',
    cientifico: 'Tityus serrulatus',
    texto:
      'É a espécie de maior preocupação, porque seu veneno tem maior potencial de gravidade e ela se adapta com facilidade às cidades. Pode se reproduzir sem macho, o que acelera sua expansão.',
    reconhecer:
      'Corpo escuro (amarelo-acastanhado), pernas, pinças e cauda amarelo-claras e uma serrilha no alto do 3º e 4º segmentos da cauda — daí o nome serrulatus.',
    destaque: true,
  },
  {
    nome: 'Escorpião-marrom',
    cientifico: 'Tityus bahiensis',
    texto: 'Presente nas regiões Sudeste, Sul e Centro-Oeste.',
    reconhecer:
      'Tronco e cauda marrom-escuros, quase avermelhados; pernas e pinças amareladas com manchas escuras. Não tem serrilha na cauda.',
    destaque: false,
  },
  {
    nome: 'Escorpião-amarelo-do-nordeste',
    cientifico: 'Tityus stigmurus',
    texto:
      'Tem poucos registros em São Paulo. Em setembro de 2026 a Vigilância Ambiental de Cotia informou ter encontrado exemplares na cidade, ainda em investigação.',
    reconhecer:
      'Amarelo-claro como o T. serrulatus, mas com uma faixa escura no meio das costas e um triângulo escuro na cabeça.',
    destaque: false,
  },
]

/** Características gerais do grupo. */
export const caracteristicas = [
  {
    icon: Ruler,
    title: 'Porte pequeno',
    text: 'As espécies urbanas mais comuns no Brasil medem entre 5 e 9 cm, incluindo a cauda. Passam despercebidas com facilidade.',
  },
  {
    icon: Activity,
    title: 'Oito patas e duas pinças',
    text: 'São aracnídeos, parentes de aranhas e carrapatos. Possuem quatro pares de pernas, um par de pinças (pedipalpos) e cauda articulada.',
  },
  {
    icon: Eye,
    title: 'Enxergam pouco',
    text: 'Apesar de terem vários olhos, dependem principalmente de vibrações e pelos sensoriais para perceber o ambiente.',
  },
  {
    icon: Thermometer,
    title: 'Resistentes',
    text: 'Suportam longos períodos sem se alimentar e toleram bem variações de temperatura, o que favorece a permanência em áreas urbanas.',
  },
]

/** Hábitos e comportamento. */
export const habitos = [
  {
    icon: Moon,
    title: 'Atividade noturna',
    text: 'Saem dos abrigos principalmente à noite, para caçar. Durante o dia permanecem escondidos em locais escuros e protegidos.',
  },
  {
    icon: Sun,
    title: 'Fogem da luz e do calor direto',
    text: 'Procuram frestas, entulhos e espaços sob objetos. Preferem ambientes úmidos, sombreados e com pouca circulação.',
  },
  {
    icon: Utensils,
    title: 'Alimentam-se de insetos',
    text: 'Baratas e outros insetos são a principal fonte de alimento. Onde há muitos insetos, há mais chance de haver escorpiões.',
  },
  {
    icon: Droplets,
    title: 'Buscam água',
    text: 'Áreas úmidas, ralos, caixas de gordura e redes de esgoto oferecem abrigo e umidade — condições favoráveis à permanência.',
  },
]

/** Locais onde costumam aparecer. */
export const locais = [
  {
    nome: 'Entulho e materiais de construção',
    detalhe: 'Pilhas de tijolos, telhas, madeira e restos de obra criam grande número de esconderijos.',
    risco: 'alto',
  },
  {
    nome: 'Terrenos baldios e mato alto',
    detalhe: 'Vegetação sem manutenção acumula folhas secas, umidade e insetos.',
    risco: 'alto',
  },
  {
    nome: 'Redes de esgoto, ralos e caixas de gordura',
    detalhe: 'Servem como abrigo e como rota de circulação entre imóveis.',
    risco: 'alto',
  },
  {
    nome: 'Frestas em muros, pisos e rodapés',
    detalhe: 'Pequenas aberturas permitem a entrada e a permanência dentro das edificações.',
    risco: 'medio',
  },
  {
    nome: 'Garagens, depósitos e áreas de serviço',
    detalhe: 'Ambientes pouco usados, com caixas e objetos parados por muito tempo.',
    risco: 'medio',
  },
  {
    nome: 'Calçados, roupas e roupas de cama',
    detalhe: 'Objetos deixados no chão ou fora de armários podem servir de abrigo temporário.',
    risco: 'medio',
  },
  {
    nome: 'Jardins, vasos e folhagens rasteiras',
    detalhe: 'Abrigo sob vasos, pedras decorativas e acúmulo de folhas.',
    risco: 'baixo',
  },
  {
    nome: 'Forros, sótãos e telhados',
    detalhe: 'Espaços escuros e raramente inspecionados dentro das edificações.',
    risco: 'baixo',
  },
]

/** Sinais que indicam maior probabilidade de presença. */
export const sinaisDeRisco = [
  'Presença frequente de baratas e outros insetos no imóvel ou na rua.',
  'Entulho, lixo ou materiais de construção acumulados na vizinhança.',
  'Terrenos baldios sem roçada próximos à residência.',
  'Ralos sem tampa, sem grelha ou com vedação danificada.',
  'Frestas visíveis em muros, pisos, rodapés e soleiras de portas.',
  'Relatos recentes de escorpiões encontrados por vizinhos na mesma rua.',
  'Obras em andamento nas proximidades, que deslocam animais dos abrigos.',
]

/** Rótulos e cores dos níveis de risco. */
export const NIVEIS_RISCO = {
  alto: { label: 'Risco alto', tone: 'danger' },
  medio: { label: 'Risco moderado', tone: 'warning' },
  baixo: { label: 'Risco menor', tone: 'green' },
}
