/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Space, Modality, Plan, InstagramPost, Testimonial, FAQItem, Trainer } from "./types";
import { imagesConfig } from "./imagesConfig";

export const spacesData: Space[] = [
  {
    id: "musculacao",
    name: "Lyon Strength Zone",
    description: "Equipamentos biomecânicos importados de última geração (Hammer Strength & Life Fitness) com anilhas calibradas e halteres de poliuretano de até 60kg.",
    image: imagesConfig.spaces.musculacao.url,
    features: ["Equipamentos Hammer Strength", "Halteres até 60kg", "Área de peso livre emborrachada premium", "Som ambiente com isolamento acústico"]
  },
  {
    id: "arena-cross",
    name: "Arena Lyon Cross",
    description: "Espaço amplo voltado para treinamento funcional de alta intensidade, com rig integrado, wall balls, kettlebells, cordas navais e trenó de empurre.",
    image: imagesConfig.spaces.arenaCross.url,
    features: ["Rig metálico profissional", "Piso de absorção de impacto de alta densidade", "Equipamentos de remo e assault bike", "Acompanhamento em grupo dinâmico"]
  },
  {
    id: "cardio-zone",
    name: "Cardio Hi-Tech",
    description: "Esteiras, elípticos e escadas Life Fitness conectados com tela touch screen, simulações virtuais de percursos reais e suporte completo para monitoramento cardíaco.",
    image: imagesConfig.spaces.cardioZone.url,
    features: ["Painéis digitais interativos", "Escadas ergométricas inteligentes", "Carregadores wireless integrados", "Vista panorâmica climatizada"]
  },
  {
    id: "recovery",
    name: "Lyon Recovery Lounge",
    description: "Área exclusiva para regeneração pós-treino, contando com crioterapia, botas de compressão pneumática, área de alongamento passivo e sauna a seco.",
    image: imagesConfig.spaces.recovery.url,
    features: ["Botas de compressão pneumática", "Banheira de gelo guiada", "Macas de liberação miofascial", "Ambiente relaxante de descompressão"]
  }
];

export const modalitiesData: Modality[] = [
  {
    id: "musculacao",
    name: "Musculação",
    tagline: "Alta performance, equipamentos ergonômicos e hipertrofia.",
    description: "Nosso setor principal de força muscular. Equipamentos ergonômicos de última geração com profissionais altamente qualificados acompanhando cada movimento seu para direcionar sua transformação corporal.",
    image: imagesConfig.modalities.musculacao.url,
    benefits: ["Hipertrofia e definição", "Aceleração do metabolismo", "Correção postural ativa", "Ganho de densidade óssea"],
    schedule: "Segunda a Sexta: 05:00 - 23:00 | Sábados: 07:00 - 20:00 | Domingos: 08:00 - 12:00"
  },
  {
    id: "hibrido",
    name: "Treinamento Híbrido",
    tagline: "O melhor de dois mundos: Musculação + Funcional.",
    description: "Combinação sob medida de musculação clássica e condicionamento funcional dinâmico. Ative força extrema e resistência cardiorrespiratória em um treino integrado de elite.",
    image: imagesConfig.modalities.hibrido.url,
    benefits: ["Queima calórica acelerada", "Melhor condicionamento cardiovascular", "Agilidade, potência e mobilidade", "Prevenção ativa de lesões"],
    schedule: "Segunda a Sexta: 06:00 - 22:00 | Sábados: 08:00 - 13:00"
  },
  {
    id: "combate",
    name: "Combate",
    tagline: "Artes marciais que esculpem sua mente e preparam seu corpo.",
    description: "Aulas dinâmicas e de alta queima calórica focadas em técnica, defesa pessoal, agilidade e coordenação. Extravase o estresse do dia a dia na nossa moderna arena de lutas (Boxe, Muay Thai).",
    image: imagesConfig.modalities.combate.url,
    benefits: ["Até 800kcal queimadas por aula", "Agilidade e reflexos rápidos", "Alívio expressivo de estresse", "Autoconfiança e disciplina"],
    schedule: "Segunda a Sexta: 08:00, 12:00, 19:30, 20:30"
  },
  {
    id: "fitness",
    name: "Fitness",
    tagline: "Energia coletiva, diversão e alto gasto calórico.",
    description: "Sessões dinâmicas criadas para quem ama se movimentar no ritmo de playlists incríveis e neons pulsantes. Melhore seu fôlego e queime gordura se divertindo.",
    image: imagesConfig.modalities.fitness.url,
    benefits: ["Gasto calórico intenso", "Saúde cardiovascular fortalecida", "Fortalecimento de membros inferiores", "Ambiente extremamente motivador"],
    schedule: "Segunda a Sexta: 07:00, 12:15, 18:30, 19:30 | Sábados: 09:00"
  },
  {
    id: "dancas-sociais",
    name: "Danças Sociais",
    tagline: "Ritmos envolventes, postura, musicalidade e socialização.",
    description: "Aprenda a dançar os ritmos mais requisitados e conecte-se com pessoas incríveis. Melhore sua postura, coordenação e viva momentos de pura descontração e bem-estar.",
    image: imagesConfig.modalities.dancasSociais.url,
    benefits: ["Melhora de coordenação e ritmo", "Socialização e autoconfiança de ferro", "Gasto energético leve e divertido", "Flexibilidade e porte postural"],
    schedule: "Terças e Quintas: 19:00 | Quartas e Sextas: 18:00"
  },
  {
    id: "personal-dance",
    name: "Personal Dance",
    tagline: "Aulas de dança exclusivas com foco individual no seu desenvolvimento.",
    description: "O aprendizado acelerado que você busca por meio de um acompanhamento 100% individualizado. Acompanhamento profissional dedicado para guiar cada passo, postura e evolução no seu ritmo.",
    image: imagesConfig.modalities.personalDance.url,
    benefits: ["Desenvolvimento técnico acelerado", "Acompanhamento totalmente exclusivo", "Treino de core e ritmo personalizado", "Flexibilidade de agenda de treino"],
    schedule: "Agendamento personalizado direto no WhatsApp"
  }
];

export const plansData: Plan[] = [
  {
    id: "steel",
    name: "Plano Steel",
    priceMonthly: 129,
    priceSemiannual: 119,
    priceAnnual: 99,
    description: "O passaporte essencial para quem busca disciplina e treinamento de força clássico.",
    benefits: [
      "Acesso ilimitado à área de Musculação",
      "Acesso ilimitado ao Cardio Hi-Tech",
      "Aplicativo Lyon com ficha de treino digital",
      "Armários rotativos diários grátis",
      "Exame de bioimpedância trimestral"
    ],
    notIncluded: [
      "Acesso à Arena Lyon Cross",
      "Aulas coletivas (Boxe, Muay Thai, Spinning)",
      "Acesso ao Lyon Recovery Lounge",
      "Direito a trazer 3 convidados por mês"
    ]
  },
  {
    id: "lyon-gold",
    name: "Plano Lyon Gold",
    priceMonthly: 189,
    priceSemiannual: 169,
    priceAnnual: 149,
    badge: "MAIS POPULAR",
    description: "O equilíbrio perfeito entre força, aulas coletivas e condicionamento dinâmico.",
    benefits: [
      "Acesso ilimitado à área de Musculação e Cardio",
      "Acesso a TODAS as Aulas Coletivas (Spinning, Boxe, Muay Thai, Pilates)",
      "Aplicativo Lyon Platinum (Fichas avançadas + Nutrição integrada)",
      "Estacionamento gratuito conveniado (2h por dia)",
      "Exame de bioimpedância mensal",
      "Participação em eventos exclusivos de comunidade Lyon",
      "Leve 1 convidado grátis para treinar junto 2x por mês"
    ],
    notIncluded: [
      "Acesso ao Lyon Recovery Lounge",
      "Sessões inclusas de crioterapia e massagem",
      "Camiseta oficial Lyon Fitness de boas-vindas"
    ],
    popular: true
  },
  {
    id: "black-imperial",
    name: "Plano Black Imperial",
    priceMonthly: 299,
    priceSemiannual: 269,
    priceAnnual: 239,
    badge: "VIP & HIGH PERFORMANCE",
    description: "A experiência máxima. Do treino de alta performance à regeneração clínica de elite.",
    benefits: [
      "Acesso TOTAL e ILIMITADO a absolutamente todas as áreas (Musculação, Cardio, Arena Cross)",
      "Acesso ilimitado a todas as aulas de lutas, spinning, pilates e mobilidade",
      "Acesso livre ao Lyon Recovery Lounge (Botas pneumáticas, crioterapia e sauna inclusos)",
      "1 Sessão de quiropraxia guiada por mês inclusa",
      "Camiseta oficial Lyon Fitness de algodão egípcio",
      "Acesso prioritário a vagas de agendamento no aplicativo",
      "Estacionamento gratuito VIP com manobrista",
      "Leve até 4 convidados por mês sem custos adicionais",
      "Isenção vitalícia de taxa de matrícula e manutenção anual"
    ]
  }
];

export const instagramPosts: InstagramPost[] = [
  {
    id: "post-1",
    image: imagesConfig.instagram.post1.url,
    caption: "A disciplina é o aço que molda o seu corpo. Forje sua melhor versão hoje na Lyon Fitness! 🔥💪 #LyonFitness #JoinThePride #GoLyon #NoExcuses",
    likes: 842,
    commentsCount: 34,
    comments: [
      { user: "marcos_ultra", text: "Melhor pegada de treino, as anilhas são top!" },
      { user: "carol_fit", text: "Segunda-feira concluída com sucesso aí, foco!" },
      { user: "lyonfitness", text: "Pra cima!! Nossa estrutura de elite está pronta para você." }
    ],
    date: "Amanhecer"
  },
  {
    id: "post-2",
    image: imagesConfig.instagram.post2.url,
    caption: "Nossa arena de boxe de alta performance não para! Técnica, velocidade e suor. Pronto para subir no ringue? 🥊🔥 #LyonFights #MentalFortitude #BoxeBrasil",
    likes: 621,
    commentsCount: 19,
    comments: [
      { user: "felipe_bjj", text: "O treino de Muay Thai aqui é sinistro!!" },
      { user: "juliana.lima", text: "Perco quase 800 calorias nessa aula, surreal" }
    ],
    date: "Ontem"
  },
  {
    id: "post-3",
    image: imagesConfig.instagram.post3.url,
    caption: "Nosso Recovery Lounge está pronto para o seu pós-treino! Botas de compressão pneumática e crioterapia para que seu corpo se regenere na velocidade máxima. ❄️🔋 #PerformanceRecovery #Biohacking #MuscleGrowth",
    likes: 1104,
    commentsCount: 56,
    comments: [
      { user: "renato_cari", text: "Isso faz uma diferença inacreditável no rendimento semanal" },
      { user: "gustavo_pro", text: "A primeira academia da região a ter isso grátis no plano. Top!" }
    ],
    date: "2 dias atrás"
  },
  {
    id: "post-4",
    image: imagesConfig.instagram.post4.url,
    caption: "Pedalar sob neons dinâmicos e som na caixa. A aula de spinning na Lyon não é só cardio, é uma experiência multissensorial completa! 🚴‍♀️✨ #SpinningExperience #CardioGlow #PelotonVibes",
    likes: 541,
    commentsCount: 15,
    comments: [
      { user: "mari_nunes", text: "Playlist de hoje foi sensacional! ⚡" },
      { user: "lucas_mon", text: "Essa aula de spining é melhor que balada kkk" }
    ],
    date: "3 dias atrás"
  },
  {
    id: "post-5",
    image: imagesConfig.instagram.post5.url,
    caption: "A verdadeira mobilidade destrava sua força máxima. Menos dores nas costas, mais amplitude no agachamento. Venha experimentar nossas sessões! 🧘‍♂️✨ #JointHealth #MobilityFirst #CorePower",
    likes: 729,
    commentsCount: 22,
    comments: [
      { user: "helen_santos", text: "Tratamento de lombar espetacular com as aulas de pilates." },
      { user: "gabriel_treinos", text: "Salvando minhas articulações depois de agachar pesado" }
    ],
    date: "4 dias atrás"
  },
  {
    id: "post-6",
    image: imagesConfig.instagram.post6.url,
    caption: "O primeiro passo do seu objetivo começa com uma avaliação de biocontrol avançada de alta precisão. Pare de adivinhar e comece a medir. 📈📊 #Bioimpedancia #MetricDriven #LyonAlcateia",
    likes: 954,
    commentsCount: 41,
    comments: [
      { user: "ricardo.antunes", text: "Equipamento profissional de alta qualidade. Curti demais meu feedback!" }
    ],
    date: "5 dias atrás"
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "test-1",
    name: "Arthur Medeiros",
    role: "Empresário e Atleta Amador",
    achievement: "Redução de 16kg e ganho de força ativa",
    quote: "A Lyon Fitness não é uma academia de rede comum onde você é apenas mais um número. O clima industrial, os aparelhos ergonômicos e o staff sempre ativo mudaram meu compromisso com o treino. O plano Black Imperial com Recovery vale cada centavo.",
    avatar: imagesConfig.testimonials.arthur.url,
    rating: 5
  },
  {
    id: "test-2",
    name: "Gabriela Brandão",
    role: "Advogada",
    achievement: "Superação de dor lombar crônica",
    quote: "Eu mal conseguia fazer agachamento leve devido a dores na coluna. Juntando as aulas de Mobilidade e o suporte biomecânico dos profissionais na musculação, hoje agacho com 60kg e estou 100% livre de dores. Ambiente super motivador e limpo!",
    avatar: imagesConfig.testimonials.gabriela.url,
    rating: 5
  },
  {
    id: "test-3",
    name: "Rodrigo 'The Wolf' Silva",
    role: "Praticante de CrossFit",
    achievement: "Aumento de 25% no condicionamento geral",
    quote: "A Arena Cross da Lyon é simplesmente sensacional. Equipamento de ponta, piso perfeito que absorve impacto de verdade e uma galera que treina junto te impulsionando pra cima. Melhor decisão que tomei no ano.",
    avatar: imagesConfig.testimonials.rodrigo.url,
    rating: 5
  }
];

export const faqData: FAQItem[] = [
  {
    id: "faq-1",
    question: "A Lyon Fitness funciona aos domingos e feriados?",
    answer: "Sim! Entendemos que seu foco não tira folga. Funcionamos em horários estendidos de Segunda a Sexta (05h às 23h), Sábados das 07h às 20h, e Domingos e Feriados das 08h às 12h."
  },
  {
    id: "faq-2",
    question: "Como funciona a taxa de matrícula e manutenção anual?",
    answer: "Não gostamos de letras miúdas. Os planos Steel e Lyon Gold possuem uma taxa de adesão padrão de R$ 99 e manutenção anual em parcela única. Porém, no plano Black Imperial você tem isenção vitalícia de ambas as taxas!"
  },
  {
    id: "faq-3",
    question: "Posso cancelar ou trancar meu plano se eu viajar?",
    answer: "Com certeza. Os planos Semestral e Anual oferecem direito a trancamento (férias de treino) de 15 a 30 dias respectivamente, sem custos adicionais. Os cancelamentos de planos recorrentes seguem a regra de aviso prévio simples estipulada em contrato, sem multas surpresa."
  },
  {
    id: "faq-4",
    question: "Preciso pagar a mais para ter direito às aulas de artes marciais?",
    answer: "As aulas coletivas (Boxe, Muay Thai, Spinning, Pilates e Mobilidade) estão 100% inclusas sem nenhum custo extra a partir do Plano Lyon Gold!"
  },
  {
    id: "faq-5",
    question: "Existe suporte exclusivo para quem está começando totalmente do zero?",
    answer: "Sim, absolutamente! Todos os nossos planos incluem montagem de treinos individualizada e orientação na sala de musculação por profissional de educação física habilitado, que acompanhará você nos primeiros exercícios para garantir postura e segurança impecáveis."
  },
  {
    id: "faq-6",
    question: "O que é o Recovery Lounge e quem tem direito de usar?",
    answer: "O Lyon Recovery Lounge é o nosso santuário de regeneração neuromuscular equipado com banheiras de crioterapia, botas de compressão pneumática Therabody e pistolas de liberação miofascial. O acesso ilimitado é exclusivo para atletas do plano Black Imperial."
  }
];

export const trainersData: Trainer[] = [
  {
    id: "felipe",
    name: "Felipe Becker",
    role: "Head Coach & Diretor Técnico",
    specialties: ["Biomecânica Avançada", "Hipertrofia Estética", "Treinamento de Força"],
    image: imagesConfig.trainers.felipe.url,
    certification: "CREF 089456-G/SP",
    bio: "Especialista em biomecânica aplicada ao fisiculturismo. Mais de 12 anos moldando físicos de elite com metodologia estritamente científica."
  },
  {
    id: "renata",
    name: "Renata Brandão",
    role: "Coordenadora de Treinamento Híbrido",
    specialties: ["Condicionamento Híbrido", "Performance Feminina", "LPO"],
    image: imagesConfig.trainers.renata.url,
    certification: "CREF 112450-G/SP",
    bio: "Ex-atleta de levantamento olímpico, focada em destravamento de mobilidade, ganho de potência e recomposição corporal feminina acelerada."
  },
  {
    id: "marcus",
    name: "Marcus Vinícius",
    role: "Especialista em Combate & Funcional",
    specialties: ["Boxe Avançado", "Muay Thai Técnico", "Cardio Resiliência"],
    image: imagesConfig.trainers.marcus.url,
    certification: "CREF 074120-G/SP",
    bio: "Treinador de competidores. Combina as técnicas mais refinadas das artes marciais e metodologia funcional para queimar até 800kcal com foco mental inabalável."
  },
  {
    id: "clarissa",
    name: "Clarissa Dornelles",
    role: "Head de Dança, Pilates & Postura",
    specialties: ["Personal Dance", "Danças Sociais", "Pilates do Movimento"],
    image: imagesConfig.trainers.clarissa.url,
    certification: "CREF 095430-G/SP",
    bio: "Bailarina profissional formada com especialização em controle motor. Une ritmo musical, ativação de core e alinhamento postural ativo."
  }
];

