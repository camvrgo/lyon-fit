/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ImageAsset {
  url: string;
  resolution: string; // Indicação da resolução recomendada para o layout
  usage: string;      // Onde a imagem está sendo usada em todo o site
  description: string; // Descrição semântica do conteúdo da imagem
}

export const imagesConfig = {
  // Hero Section Background
  hero: {
    url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1920",
    resolution: "1920x1080 (Larga / Alta Definição)",
    usage: "Fundo principal em tela cheia do banner (Seção Hero)",
    description: "Equipamentos de musculação em tom escuro contrastando com luzes amareladas/quentes"
  } as ImageAsset,

  // About/Section Image
  about: {
    url: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=800",
    resolution: "800x1000 (Retrato / Quadrado)",
    usage: "Cartão lateral explicativo da Seção Sobre Nós (About)",
    description: "Gaiolas de agachamento e pesos livres em academia com estilo industrial"
  } as ImageAsset,

  // Spaces Section Images (Tour Virtual e Visualizador de Espaços)
  spaces: {
    musculacao: {
      url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=1200",
      resolution: "1200x800 (Paisagem / 3:2)",
      usage: "Seção de Espaços (Lyon Strength Zone) & Modal de Tour Virtual",
      description: "Halteres de poliuretano alinhados em primeiro plano com foco estético e iluminação de elite"
    } as ImageAsset,
    arenaCross: {
      url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200",
      resolution: "1200x800 (Paisagem / 3:2)",
      usage: "Seção de Espaços (Arena Lyon Cross) & Modal de Tour Virtual",
      description: "Trecho interno de box de alta intensidade (CrossFit), com barras olímpicas e anilhas pesadas"
    } as ImageAsset,
    cardioZone: {
      url: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=1200",
      resolution: "1200x800 (Paisagem / 3:2)",
      usage: "Seção de Espaços (Cardio Hi-Tech) & Modal de Tour Virtual",
      description: "Esteiras profissionais alinhadas voltadas para o vidro sob luz solar filtrada"
    } as ImageAsset,
    recovery: {
      url: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=1200",
      resolution: "1200x800 (Paisagem / 3:2)",
      usage: "Seção de Espaços (Lyon Recovery Lounge) & Modal de Tour Virtual",
      description: "Banheiras de gelo para crioterapia e ambiente de descompressão iluminado em neon calmo"
    } as ImageAsset,
  },

  // Modalities Section Grid
  modalities: {
    musculacao: {
      url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
      resolution: "800x600 (Paisagem / 4:3)",
      usage: "Cartão de Modalidade: Musculação",
      description: "Atleta feminina fazendo elevação lateral com halteres na sala de musculação"
    } as ImageAsset,
    hibrido: {
      url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
      resolution: "800x600 (Paisagem / 4:3)",
      usage: "Cartão de Modalidade: Treinamento Híbrido",
      description: "Atleta masculino segurando barra em posição de peso morto/levantamento terra"
    } as ImageAsset,
    combate: {
      url: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=800",
      resolution: "800x600 (Paisagem / 4:3)",
      usage: "Cartão de Modalidade: Combate (Artes Marciais)",
      description: "Pares de luvas de boxe vermelhas e pretas amarradas em sacos de pancada de couro"
    } as ImageAsset,
    fitness: {
      url: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800",
      resolution: "800x600 (Paisagem / 4:3)",
      usage: "Cartão de Modalidade: Fitness (Aulas Coletivas / Spinning)",
      description: "Grupo de pessoas pedalando em bicicletas de ciclismo indoor sob luz ambiente neon"
    } as ImageAsset,
    dancasSociais: {
      url: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800",
      resolution: "800x600 (Paisagem / 4:3)",
      usage: "Cartão de Modalidade: Danças Sociais",
      description: "Duas pessoas dançando com passos ritmados no estúdio com piso de madeira clássico"
    } as ImageAsset,
    personalDance: {
      url: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&q=80&w=800",
      resolution: "800x600 (Paisagem / 4:3)",
      usage: "Cartão de Modalidade: Personal Dance",
      description: "Bailarina executando salto dinâmico ou passo de dança contemporânea em estúdio minimalista"
    } as ImageAsset,
  },

  // Instagram Dynamic Feed Images
  instagram: {
    post1: {
      url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600",
      resolution: "600x600 (Quadrada / 1:1)",
      usage: "Feed do Instagram (Post 1 de disciplina e força)",
      description: "Barras olímpicas com anilhas em academia de Crossfit"
    } as ImageAsset,
    post2: {
      url: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=600",
      resolution: "600x600 (Quadrada / 1:1)",
      usage: "Feed do Instagram (Post 2 de boxe e lutas)",
      description: "Sacos de pancada profissionais em estúdio de combate"
    } as ImageAsset,
    post3: {
      url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600",
      resolution: "600x600 (Quadrada / 1:1)",
      usage: "Feed do Instagram (Post 3 de Recovery Lounge)",
      description: "Botas pneumáticas para drenagem linfática e recuperação física Therabody"
    } as ImageAsset,
    post4: {
      url: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600",
      resolution: "600x600 (Quadrada / 1:1)",
      usage: "Feed do Instagram (Post 4 de ciclismo indoor / spinning)",
      description: "Bicicletas de spinning cercadas por neons coloridos pulsantes"
    } as ImageAsset,
    post5: {
      url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600",
      resolution: "600x600 (Quadrada / 1:1)",
      usage: "Feed do Instagram (Post 5 de mobilidade articular / pilates)",
      description: "Prancha de alongamento ativo e postura correta em estúdio de pilates"
    } as ImageAsset,
    post6: {
      url: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600",
      resolution: "600x600 (Quadrada / 1:1)",
      usage: "Feed do Instagram (Post 6 de avaliação biomecânica de precisão)",
      description: "Área de esteiras e mapeamento de corrida biomecânica do atleta"
    } as ImageAsset,
  },

  // Testimonials Section Avatars
  testimonials: {
    arthur: {
      url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
      resolution: "150x150 (Circular / 1:1)",
      usage: "Foto do Depoimento de Arthur Medeiros",
      description: "Avatar masculino de empresário com visual moderno e barbudo"
    } as ImageAsset,
    gabriela: {
      url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
      resolution: "150x150 (Circular / 1:1)",
      usage: "Foto do Depoimento de Gabriela Brandão",
      description: "Avatar feminino sorridente com cabelo escuro e visual corporativo limpo"
    } as ImageAsset,
    rodrigo: {
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
      resolution: "150x150 (Circular / 1:1)",
      usage: "Foto do Depoimento de Rodrigo Silva",
      description: "Avatar masculino sorrindo de forma amigável contra fundo cinza"
    } as ImageAsset,
  },

  // Elite Trainer Profiles
  trainers: {
    felipe: {
      url: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=600",
      resolution: "600x800 (Retrato / 3:4)",
      usage: "Perfil do Treinador Felipe Becker",
      description: "Treinador com físico atlético sorrindo com os braços cruzados vestindo roupa esportiva cinza"
    } as ImageAsset,
    renata: {
      url: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=600",
      resolution: "600x800 (Retrato / 3:4)",
      usage: "Perfil da Treinadora Renata Brandão",
      description: "Atleta feminina ultra-definida apoiada em barra de agachamento com olhar determinado"
    } as ImageAsset,
    marcus: {
      url: "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&q=80&w=600",
      resolution: "600x800 (Retrato / 3:4)",
      usage: "Perfil do Treinador Marcus Vinícius",
      description: "Atleta profissional focado com bandagens nas mãos e expressão de campeão de combate"
    } as ImageAsset,
    clarissa: {
      url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600",
      resolution: "600x800 (Retrato / 3:4)",
      usage: "Perfil da Treinadora Clarissa Dornelles",
      description: "Treinadora de dança e pilates sorrindo elegantemente em pose clássica de estúdio"
    } as ImageAsset,
  },

  // Small Notification/Toast popups avatars (Social Proof Notification)
  notificationAvatars: {
    male: [
      {
        url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120",
        resolution: "120x120 (Mini Circular / 1:1)",
        usage: "Gatilho de Notificação de Matrícula (Candidatos Masculinos)",
        description: "Avatar de Lucas, Thiago, Mateus, Rodrigo etc."
      } as ImageAsset,
      {
        url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120",
        resolution: "120x120 (Mini Circular / 1:1)",
        usage: "Gatilho de Notificação de Matrícula (Candidatos Masculinos)",
        description: "Avatar masculino jovem tirando retrato estúdio"
      } as ImageAsset,
      {
        url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120",
        resolution: "120x120 (Mini Circular / 1:1)",
        usage: "Gatilho de Notificação de Matrícula (Candidatos Masculinos)",
        description: "Avatar masculino com expressão confiante e alegre"
      } as ImageAsset,
      {
        url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120",
        resolution: "120x120 (Mini Circular / 1:1)",
        usage: "Gatilho de Notificação de Matrícula (Candidatos Masculinos)",
        description: "Avatar masculino espontâneo sorrindo timidamente"
      } as ImageAsset,
      {
        url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120",
        resolution: "120x120 (Mini Circular / 1:1)",
        usage: "Gatilho de Notificação de Matrícula (Candidatos Masculinos)",
        description: "Avatar de empresário na casa dos 30 anos sorrindo de terno"
      } as ImageAsset,
    ],
    female: [
      {
        url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120",
        resolution: "120x120 (Mini Circular / 1:1)",
        usage: "Gatilho de Notificação de Matrícula (Candidatos Femininos)",
        description: "Avatar de Mariana, Larissa, Camila, Renata etc."
      } as ImageAsset,
      {
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120",
        resolution: "120x120 (Mini Circular / 1:1)",
        usage: "Gatilho de Notificação de Matrícula (Candidatos Femininos)",
        description: "Retrato estúdio de modelo feminina confiante"
      } as ImageAsset,
      {
        url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=120",
        resolution: "120x120 (Mini Circular / 1:1)",
        usage: "Gatilho de Notificação de Matrícula (Candidatos Femininos)",
        description: "Avatar feminino rindo descontraidamente na rua"
      } as ImageAsset,
      {
        url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120",
        resolution: "120x120 (Mini Circular / 1:1)",
        usage: "Gatilho de Notificação de Matrícula (Candidatos Femininos)",
        description: "Avatar de mulher inteligente com óculos olhando em direção à câmera"
      } as ImageAsset,
      {
        url: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=120",
        resolution: "120x120 (Mini Circular / 1:1)",
        usage: "Gatilho de Notificação de Matrícula (Candidatos Femininos)",
        description: "Mulher loira sorrindo de perfil sob luz natural quente"
      } as ImageAsset,
    ]
  }
};
