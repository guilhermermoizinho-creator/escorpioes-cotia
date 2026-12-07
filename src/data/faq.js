/**
 * Perguntas frequentes. `answer` aceita texto simples ou elementos JSX
 * montados na própria página.
 *
 * Respostas alinhadas em 19/10/2026 ao Pacote de Conteúdo da Equipe 3.
 * As 12 respostas da seção 5 do pacote ainda não foram recebidas.
 */
import { VIGILANCIA_AMBIENTAL } from './emergencia.js'

export const perguntas = [
  {
    id: 'encontrei',
    question: 'O que fazer ao encontrar um escorpião?',
    paragraphs: [
      'Não toque no animal, nem com luvas comuns, e não use inseticida ou outro produto químico para eliminá-lo. Afaste crianças e animais de estimação.',
      `Avise a Vigilância Ambiental de Cotia pelo telefone ${VIGILANCIA_AMBIENTAL.telefone} ou pelo e-mail ${VIGILANCIA_AMBIENTAL.email}. A equipe avalia o local e as medidas necessárias.`,
      'Só tente capturar se você se sentir seguro e nunca sozinho, usando um frasco plástico de boca larga e uma folha firme de papel. Sem segurança, não tente.',
    ],
    link: 'encontrei',
  },
  {
    id: 'evitar',
    question: 'Como evitar escorpiões em casa?',
    paragraphs: [
      'A prevenção funciona atacando três pontos: tirar o esconderijo, cortar o alimento e fechar as entradas.',
      'Na prática: não acumule entulho, folhas e material de construção perto da casa, vede frestas, coloque telas em ralos, pias e tanques e guarde o lixo bem fechado. Baratas são o principal alimento dos escorpiões.',
      'Sacuda roupas e calçados antes de usar e afaste camas e berços da parede. Dedetização contra escorpiões não é indicada: pode fazê-los sair do esconderijo e aumentar o risco de acidente.',
    ],
    link: 'prevencao',
  },
  {
    id: 'perigo',
    question: 'Todo escorpião é perigoso?',
    paragraphs: [
      'Em São Paulo, as espécies de maior importância para a saúde são do gênero Tityus. O escorpião-amarelo é o de maior preocupação, porque seu veneno tem maior potencial de gravidade.',
      'Não é possível avaliar o risco apenas pela aparência do animal ou pela intensidade inicial dos sintomas. Por isso, toda picada deve ser avaliada por um serviço de saúde.',
      'Crianças são o grupo mais suscetível ao envenenamento grave, e idosos também merecem atenção extra.',
    ],
    link: 'conheca',
  },
  {
    id: 'picada',
    question: 'O que fazer em caso de picada?',
    paragraphs: [
      'Procure atendimento médico imediatamente. Em urgência, ligue SAMU 192 ou Bombeiros 193. Esse passo não deve ser adiado por nenhum outro.',
      'Enquanto se desloca, sem atrasar, lave o local com água e sabão e, se quiser, aplique compressa morna para aliviar a dor.',
      'Não aplique substâncias no local, não faça torniquete, não corte nem tente sugar o veneno, e não atrase a ida ao serviço de saúde para tentar remédios caseiros.',
    ],
    link: 'picada',
  },
  {
    id: 'onde',
    question: 'Onde procurar atendimento?',
    paragraphs: [
      'Segundo a Prefeitura, o Hospital Regional de Cotia é a referência na região para acidentes com animais peçonhentos. Em urgência, ligue 192.',
      'Crianças picadas devem ser levadas imediatamente à unidade de referência; se ela for longe, procure o pronto atendimento ou hospital mais próximo.',
      'O soro antiescorpiônico é aplicado em hospital, sob supervisão médica, e nem todo caso precisa dele. O atendimento pelo SUS é gratuito.',
    ],
    link: 'atendimento',
  },
  {
    id: 'comunicar',
    question: 'Como comunicar a presença de escorpiões?',
    paragraphs: [
      `Avise a Vigilância Ambiental de Cotia pelo telefone ${VIGILANCIA_AMBIENTAL.telefone} ou pelo e-mail ${VIGILANCIA_AMBIENTAL.email}.`,
      'A equipe avalia o local e as medidas necessárias; as visitas incluem inspeção à noite, quando os escorpiões estão mais ativos. Seu aviso ajuda a identificar os bairros com mais ocorrências.',
      'Se o problema for um terreno baldio vizinho, peça ao proprietário ou à Prefeitura a limpeza de pelo menos uma faixa de um a dois metros junto às casas.',
    ],
    link: 'atendimento',
  },
  {
    id: 'quantos',
    question: 'Quantos acidentes com escorpião houve em Cotia?',
    paragraphs: [
      'De 2016 a 01/09/2026, foram notificados 72 acidentes com escorpião em pessoas que moram em Cotia, 6 deles em 2026 (ano ainda incompleto). A contagem é por município de residência, segundo o SINAN.',
      'De 2016 a 2025, Cotia teve em média 2,4 casos por 100 mil habitantes por ano, a 11ª taxa entre os 13 municípios da região analisados. Os números são de acidentes notificados, não da quantidade de escorpiões na cidade.',
    ],
    link: 'dados',
  },
]
