import {
  Bird,
  Bug,
  CalendarClock,
  DoorClosed,
  Droplets,
  Footprints,
  Hand,
  Leaf,
  Mountain,
  Shirt,
  SprayCan,
  Trash2,
  TreePine,
} from 'lucide-react'

/* Textos revisados a partir do Pacote de Conteúdo da Equipe 3
   (Sprint 2 · Aula 1, fontes F1 a F6, consultadas em 19/10/2026). */

/** Dentro de casa. */
export const dentroDeCasa = [
  {
    icon: Footprints,
    title: 'Sacuda roupas e calçados',
    text: 'Examine roupas e calçados antes de usar: escorpiões podem se esconder neles e picam quando são apertados contra o corpo.',
  },
  {
    icon: Droplets,
    title: 'Proteja ralos, pias e tanques',
    text: 'Coloque telas ou protetores em ralos, pias e tanques, e use soleiras nas portas e janelas.',
  },
  {
    icon: DoorClosed,
    title: 'Vede frestas e buracos',
    text: 'Feche frestas e buracos em paredes, pisos e entre o forro e a parede; conserte rodapés soltos.',
  },
  {
    icon: Shirt,
    title: 'Afaste camas e berços da parede',
    text: 'Não deixe roupas de cama encostarem no chão e não pendure roupas na parede.',
  },
  {
    icon: Trash2,
    title: 'Lixo bem fechado',
    text: 'Guarde o lixo em sacos ou recipientes bem fechados.',
  },
]

/** Fora de casa. */
export const foraDeCasa = [
  {
    icon: Leaf,
    title: 'Sem entulho perto da casa',
    text: 'Não acumule entulho, folhas secas, lixo ou material de construção perto da casa e mantenha a grama aparada.',
  },
  {
    icon: Mountain,
    title: 'Cuidado com pedras e folhagem densa',
    text: 'Evite folhagem densa encostada em muros e paredes, e evite decoração com pedras e muros de pedra, que servem de abrigo.',
  },
  {
    icon: Hand,
    title: 'Use luvas e calçados de raspa de couro',
    text: 'Para limpar o quintal e manusear blocos, telhas e materiais guardados. Não coloque a mão sem luva em buracos, sob pedras ou em troncos podres.',
  },
  {
    icon: TreePine,
    title: 'Terreno baldio ao lado',
    text: 'Peça ao proprietário ou à Prefeitura a limpeza de pelo menos uma faixa de um a dois metros junto às casas.',
  },
]

/** Informações complementares. */
export const complementos = [
  {
    icon: Bug,
    title: 'Controle de baratas',
    text: 'Baratas são o principal alimento dos escorpiões em área urbana. Se precisar usar inseticida contra baratas, prefira formulações em gel ou pó e contrate empresa especializada.',
  },
  {
    icon: Bird,
    title: 'A natureza ajuda',
    text: 'Preserve corujas, lagartos e sapos, que são inimigos naturais dos escorpiões.',
  },
  {
    icon: CalendarClock,
    title: 'Época de atenção',
    text: 'No estado de São Paulo, o nível de infestação começa a subir em julho e os acidentes têm pico em novembro (CVE-SP). Na região de Cotia, a maior média mensal de notificações é em outubro, e primavera e verão reúnem cerca de 70% dos casos.',
  },
]

/** O que não ajuda. */
export const naoFazer = [
  {
    icon: SprayCan,
    title: 'Dedetização contra escorpiões não é indicada',
    text: 'A Prefeitura e o Governo do Estado alertam que a dedetização contra escorpiões não é indicada nem eficiente e pode fazê-los sair do esconderijo, aumentando o risco de acidente.',
  },
]
