import { Flower2, Brain, HeartHandshake, CheckCircle2 } from 'lucide-react';

export const BRAND_NAME = "Fernanda Zotti";
export const BRAND_TITLE = "Terapeuta Cristã e Psicanalista";
export const WHATSAPP_NUMBER = "554195001580";
export const WHATSAPP_URL = "https://wa.me/554195001580?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20minha%20primeira%20sess%C3%A3o%20gratuita.";
export const CALENDLY_URL = WHATSAPP_URL; // Fallback to WhatsApp for existing references

export const NAV_LINKS = [
  { label: "Início", href: "#hero" },
  { label: "Para Você", href: "#identificacao" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Sobre Mim", href: "#sobre" },
];

export const HERO_CONTENT = {
  headline: "Encontre o equilíbrio emocional entre a Maternidade, seu Casamento e sua Fé.",
  subheadline: "Terapia especializada para mulheres que buscam curar suas emoções e fortalecer sua identidade à luz de princípios cristãos.",
  cta: "Agendar 1ª Sessão Grátis",
};

export const PAIN_POINTS = {
  title: "Você tem se sentido sobrecarregada ultimamente?",
  subtitle: "Muitas mulheres cristãs carregam um peso silencioso. Talvez você se identifique com:",
  points: [
    { label: "Culpa Materna", description: "A sensação constante de que não está fazendo o suficiente pelos seus filhos." },
    { label: "Desconexão Conjugal", description: "Dificuldade em se comunicar com seu esposo ou frieza no relacionamento." },
    { label: "Crise Espiritual", description: "Sente que sua fé esfriou por causa da ansiedade e do cansaço mental." },
    { label: "Perda de Identidade", description: "Você cuida de todo mundo, mas esqueceu de quem você é." }
  ],
  transition: "Você não precisa carregar esse fardo sozinha. Existe um caminho de cura e renovação."
};

export const SOLUTION = [
  {
    id: 'terapia-fe',
    title: "Psicanálise & Fé",
    description: "Uma abordagem terapêutica profunda, que respeita e integra seus valores cristãos, sem julgamentos.",
    icon: Flower2,
  },
  {
    id: 'gestao-emocional',
    title: "Gestão das Emoções",
    description: "Aprenda ferramentas práticas para lidar com a ansiedade e o estresse da rotina.",
    icon: Brain,
  },
  {
    id: 'relacionamentos',
    title: "Resgate dos Relacionamentos",
    description: "Entenda como impor limites saudáveis e restaurar a conexão com quem você ama.",
    icon: HeartHandshake,
  },
];

export const ABOUT_CONTENT = {
  title: "Olá, eu sou a Fernanda Zotti",
  bio: [
    "Sou terapeuta cristã e psicanalista. Minha missão é ajudar mulheres a organizarem seu mundo interior. Acredito que a saúde emocional é fundamental para vivermos o propósito que Deus tem para nós.",
    "Através da terapia online, já ajudei centenas de mulheres a vencerem a ansiedade, restaurarem seus casamentos e viverem uma maternidade mais leve e intencional."
  ],
  cta: "Agendar 1ª Sessão Grátis"
};

export const STEPS = [
  {
    number: "01",
    title: "Agende Grátis",
    text: "Clique no botão e fale diretamente comigo no WhatsApp para escolher o melhor horário. A primeira sessão é gratuita."
  },
  {
    number: "02",
    title: "Conecte-se",
    text: "Você receberá um link para nossa videochamada segura."
  },
  {
    number: "03",
    title: "Transforme",
    text: "Inicie sua jornada de autoconhecimento e cura emocional."
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    text: "A Fernanda me ajudou a ver que eu não precisava ser perfeita para ser uma boa mãe. Hoje vivo muito mais leve.",
    author: "M.S.",
  },
  {
    id: 2,
    text: "Meu casamento estava por um fio. A terapia me deu clareza para agir com sabedoria e não apenas por emoção.",
    author: "A.L.",
  },
  {
    id: 3,
    text: "Sentia muita culpa por não conseguir dar conta de tudo. As sessões me ajudaram a priorizar o que realmente importa.",
    author: "R.C.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Como funciona a 1ª sessão gratuita?",
    answer: "É um encontro inicial para nos conhecermos, entendermos suas demandas e eu te explicar como a terapia pode ajudar no seu caso. É totalmente sem custo.",
  },
  {
    question: "É online?",
    answer: "Sim, atendimento 100% online para todo o Brasil e mundo, através de videochamada segura.",
  },
  {
    question: "Aceita plano de saúde?",
    answer: "O atendimento é particular, mas forneço recibo para que você possa solicitar o reembolso junto ao seu convênio médico, caso ele cubra terapia.",
  },
  {
    question: "Qual a duração da sessão?",
    answer: "As sessões têm duração de 50 minutos, tempo ideal para trabalharmos suas questões com profundidade.",
  },
  {
    question: "Preciso ser cristã para fazer terapia?",
    answer: "Não. O acolhimento é para todas as mulheres, com ética e profissionalismo, mas a base dos meus valores e da minha visão de mundo é cristã.",
  },
];

export const FOOTER_CONTACT = {
  email: "contato@fernandazotti.com.br",
  instagram: "@fernandazotti",
};