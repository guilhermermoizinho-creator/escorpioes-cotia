import {
  Ban,
  Baby,
  Hand,
  Phone,
  ShieldAlert,
  ShieldOff,
  Droplets,
} from 'lucide-react'

/* Textos revisados a partir do Pacote de Conteúdo da Equipe 3
   (Sprint 2 · Aula 1, fontes consultadas em 19/10/2026).
   Encontrei: F2, F3, F6. Picada: F1, F2, F3, F8. */

/** Contato da Vigilância Ambiental de Cotia (Prefeitura, 17/09/2026). */
export const VIGILANCIA_AMBIENTAL = {
  telefone: '4616-6493',
  email: 'vigilancia.ambiental@cotia.sp.gov.br',
}

/** Passo a passo ao encontrar um escorpião. */
export const passosEncontrei = [
  {
    icon: Hand,
    title: 'Não toque no animal',
    text: 'Nem mesmo com luvas comuns. Afaste crianças e animais de estimação do local.',
  },
  {
    icon: ShieldOff,
    title: 'Não use inseticida',
    text: 'Não use inseticida nem outro produto químico para eliminá-lo: isso não resolve e pode espalhar o animal pela casa.',
  },
  {
    icon: Phone,
    title: 'Avise a Vigilância Ambiental de Cotia',
    text: `Ligue ${VIGILANCIA_AMBIENTAL.telefone} ou escreva para ${VIGILANCIA_AMBIENTAL.email}. A equipe avalia o local e as medidas necessárias; as visitas incluem inspeção à noite, quando os escorpiões estão mais ativos. Seu aviso ajuda a identificar os bairros com mais ocorrências.`,
  },
  {
    icon: ShieldAlert,
    title: 'Capture só se você se sentir seguro — e nunca sozinho',
    text: 'Coloque sobre o animal um frasco plástico de boca larga, deslize por baixo uma folha firme de papel (cartolina), vire o frasco e feche bem a tampa. Para empurrar o animal, use um objeto longo, fino e liso, mantendo a mão a mais de 30 cm. Se ele agarrar o objeto, solte-o sem sacudir.',
  },
  {
    icon: Ban,
    title: 'Sem segurança, não tente',
    text: 'Se não houver segurança para capturar, mantenha distância e chame a Vigilância Ambiental.',
  },
]

/** Orientações em caso de picada. */
export const passosPicada = [
  {
    icon: ShieldAlert,
    title: 'Procure atendimento médico imediatamente',
    text: 'Esse é o passo mais importante e não deve ser adiado por nenhum outro. Em urgência, ligue SAMU 192 ou Bombeiros 193.',
  },
  {
    icon: Baby,
    title: 'Crianças até 10 anos: vá o mais rápido possível',
    text: 'Leve à unidade de referência para acidentes com escorpião. Se ela for longe, procure o pronto atendimento, pronto-socorro ou hospital mais próximo, ou ligue 192.',
  },
  {
    icon: Droplets,
    title: 'Enquanto se desloca, sem atrasar',
    text: 'Lave o local com água e sabão e, se quiser, aplique compressa morna para aliviar a dor. Se for possível e não demorar, leve o animal capturado com cuidado, usando pinça longa e pote com tampa.',
  },
]

/** Condutas que devem ser evitadas. */
export const naoFacaPicada = [
  'Não aplique substâncias no local (fezes, álcool, querosene, fumo, ervas, urina) nem faça curativo que feche a picada.',
  'Não faça torniquete, não corte nem tente sugar o veneno.',
  'Não atrase a ida ao serviço de saúde para tentar remédios caseiros.',
]

/** Sinais e sintomas após a picada. */
export const sintomasLocais =
  'Dor no local, de início imediato em praticamente todos os casos. Pode irradiar pelo membro, com formigamento, vermelhidão e suor local.'

/** Sinais de alerta — podem surgir de minutos a poucas horas depois. */
export const sinaisAtencao = [
  'Suor intenso, agitação ou tremores.',
  'Náuseas, vômitos ou muita salivação.',
  'Alterações da pressão ou do batimento cardíaco.',
  'Falta de ar.',
]

/** Sinais em crianças. */
export const sinaisCriancas =
  'Choro intenso e repentino, depois suor, sonolência alternando com agitação, baba, respiração ofegante e vômitos. Diante desses sinais, mesmo sem ter visto o animal, pense em escorpião e procure atendimento.'
