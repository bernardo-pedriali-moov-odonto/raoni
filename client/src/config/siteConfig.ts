export const siteConfig = {
  brandName: "Raoni Odontologia Estética",
  whatsappNumber: "5511967408035",
  whatsappDisplay: "(11) 96740-8035",
  instagramUrl: "https://www.instagram.com/raoniodontologiaestetica",
  instagramHandle: "@raoniodontologiaestetica",
  address: {
    street: "Alameda Grajaú, 614 — Sala 411",
    neighborhood: "Alphaville Industrial",
    cityState: "Barueri - SP",
    zipCode: "06454-050",
    reference: "Em frente ao Shopping Iguatemi Alphaville",
    full: "Alameda Grajaú, 614, Sala 411 — Alphaville Industrial, Barueri - SP, 06454-050",
    mapsQuery: "Alameda Grajaú, 614 - Alphaville Industrial, Barueri - SP, 06454-050",
  },
  openingHours: "[INSERIR HORÁRIO DE ATENDIMENTO]",
  technicalResponsible: {
    name: "Dr. Lucas Antonio Ianoni", // [CONFIRMAR SE É O RT DA CLÍNICA]
    cro: "CRO-SP 145814",
  },
  showTeamSection: true,
  team: [
    {
      name: "Dr. Lucas Antonio Ianoni",
      role: "Cirurgião-Dentista", // [COMPLETAR ESPECIALIDADE]
      cro: "CRO-SP 145814",
      bio: "[INSERIR MINI BIO PROFISSIONAL]",
      image: "/images/equipe-02.jpg",
    },
    {
      name: "Dra. Thais Limara Caramella Rodrigues Alves",
      role: "Cirurgiã-Dentista", // [COMPLETAR ESPECIALIDADE]
      cro: "CRO-SP 182535-PV",
      bio: "[INSERIR MINI BIO PROFISSIONAL]",
      image: "/images/equipe-01.jpg",
    },
    {
      name: "Dra. Verônica Paula do Nascimento",
      role: "Cirurgiã-Dentista", // [COMPLETAR ESPECIALIDADE]
      cro: "CRO-SP 177272-PV",
      bio: "[INSERIR MINI BIO PROFISSIONAL]",
      image: "/images/equipe-03.jpg", // Ainda sem foto profissional — exibir fallback elegante
    },
  ],
  whatsappMessages: {
    default: "Olá! Vim pelo site da Raoni Odontologia Estética e gostaria de agendar uma avaliação em Alphaville.",
    reabilitacao: "Olá! Gostaria de agendar uma avaliação para Reabilitação Oral e próteses com aparência natural.",
    implantes: "Olá! Gostaria de saber mais sobre Implantes Dentários e planejamento com o laboratório Custom Smile.",
    facetas: "Olá! Gostaria de agendar uma avaliação para Facetas Cerâmicas / Lentes de Contato Dental.",
    alinhadores: "Olá! Gostaria de informações sobre Alinhadores Transparentes na Raoni.",
    endodontia: "Olá! Gostaria de agendar uma avaliação odontológica na Raoni em Alphaville.",
  },
} as const;

export const whatsappLink = (message: string = siteConfig.whatsappMessages.default) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
