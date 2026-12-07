import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Bug,
  HeartPulse,
  HelpCircle,
  Home,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'

/**
 * Fonte única de verdade da navegação.
 * Usada pelo menu lateral, pelo roteador e pelos atalhos entre páginas.
 */
export const navigation = [
  {
    id: 'inicio',
    path: '/',
    label: 'Início',
    short: 'Início',
    icon: Home,
    description: 'Visão geral do portal.',
  },
  {
    id: 'conheca',
    path: '/conheca-os-escorpioes',
    label: 'Conheça os escorpiões',
    short: 'Conheça',
    icon: Bug,
    description: 'O que são, características e hábitos.',
  },
  {
    id: 'prevencao',
    path: '/prevencao',
    label: 'Prevenção',
    short: 'Prevenção',
    icon: ShieldCheck,
    description: 'Reduza o risco de acidentes.',
  },
  {
    id: 'encontrei',
    path: '/encontrei-um-escorpiao',
    label: 'Encontrei um escorpião',
    short: 'Encontrei',
    icon: AlertTriangle,
    description: 'Saiba como agir com segurança.',
  },
  {
    id: 'picada',
    path: '/fui-picado',
    label: 'Fui picado: o que fazer?',
    short: 'Fui picado',
    icon: HeartPulse,
    description: 'Orientações de emergência.',
  },
  {
    id: 'atendimento',
    path: '/atendimento-em-cotia',
    label: 'Atendimento em Cotia',
    short: 'Atendimento',
    icon: Stethoscope,
    description: 'Veja onde procurar ajuda.',
  },
  {
    id: 'dados',
    path: '/dados-de-cotia',
    label: 'Dados de Cotia',
    short: 'Dados',
    icon: BarChart3,
    description: 'Painel de acompanhamento.',
  },
  {
    id: 'faq',
    path: '/perguntas-frequentes',
    label: 'Perguntas frequentes',
    short: 'FAQ',
    icon: HelpCircle,
    description: 'Dúvidas mais comuns.',
  },
  {
    id: 'fontes',
    path: '/fontes-e-atualizacao',
    label: 'Fontes e atualização',
    short: 'Fontes',
    icon: BookOpen,
    description: 'Referências e transparência.',
  },
]

/** Busca um item de navegação pelo id. */
export const navItem = (id) => navigation.find((item) => item.id === id)

/** Caminho de um item de navegação pelo id. */
export const pathOf = (id) => navItem(id)?.path ?? '/'
