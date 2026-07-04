// =============================================================
// DADOS CENTRAIS DO SITE
// Edite os valores abaixo para atualizar contatos e textos
// em todo o site a partir de um único lugar.
// =============================================================

export const business = {
  name: "Cleiton Lages Fotografias",
  shortName: "Cleiton Lages",
  city: "Contagem",
  state: "MG",
  serviceArea: "Contagem e Região Metropolitana de Belo Horizonte",
  email: "cleitonalagesfoto@gmail.com",
  // "Fonte" do briefing interpretado como telefone fixo (Fone)
  phoneDisplay: "(31) 2557-1239",
  phoneHref: "tel:+553125571239",
  whatsappDisplay: "+55 31 98531-0266",
  whatsappHref: "https://wa.me/5531985310266",
  whatsappNumberRaw: "5531985310266",
};

export const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/cleitonlagesfotografias/",
    icon: "instagram",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/people/Cleiton-Lages-Fotografias/",
    icon: "facebook",
  },
];

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Contato", href: "#contato" },
];

export const heroContent = {
  eyebrow: "Fotografia de casamentos · Contagem, MG",
  headlineLines: ["Instantes reais,", "elegância atemporal."],
  subheadline:
    "Cobertura fotográfica de casamentos, debutantes e ensaios personalizados na Grande Belo Horizonte, com sensibilidade documental e olhar autoral.",
  ctaPrimary: "Solicitar orçamento",
  ctaSecondary: "Ver portfólio",
};

export const aboutContent = {
  eyebrow: "Sobre o fotógrafo",
  headline: "Cleiton Lages",
  paragraphs: [
    "Fotógrafo profissional localizado em Contagem, Minas Gerais, especializado na cobertura de casamentos, ensaios de debutantes e sessões fotográficas personalizadas.",
    "Reconhecido na região pela atenção aos detalhes e pela agilidade em registrar momentos espontâneos e emocionantes, Cleiton atua com uma abordagem que mistura o tradicional, a fotorreportagem de estilo documental e a fotografia artística e autoral.",
  ],
  styleTags: ["Tradicional", "Fotorreportagem", "Artística & Autoral"],
};

export const services = [
  {
    number: "01",
    title: "Casamentos",
    description:
      "Cobertura completa da cerimônia e da recepção, com um olhar documental para captar as emoções reais do dia — dos preparativos até a pista de dança.",
  },
  {
    number: "02",
    title: "Ensaios",
    description:
      "Sessões de pré-wedding, pós-wedding e debutantes de 15 anos, com direção leve e resultados autênticos, no estúdio, ao ar livre ou no local de sua escolha.",
  },
  {
    number: "03",
    title: "Produtos",
    description:
      "Entrega das fotografias em alta resolução, além de álbuns e mini-álbuns impressos personalizados para guardar a história com o cuidado que ela merece.",
  },
];

export const differentials = [
  {
    title: "Atenção aos detalhes",
    description: "Cada composição é pensada com cuidado, sem perder a espontaneidade do momento.",
  },
  {
    title: "Agilidade no registro",
    description: "Preparo para captar instantes emocionantes assim que eles acontecem, sem poses forçadas.",
  },
  {
    title: "Estilo versátil",
    description: "Do tradicional ao autoral, um repertório que se adapta à história de cada cliente.",
  },
  {
    title: "Presença na Grande BH",
    description: "Atendimento em Contagem e em toda a Região Metropolitana de Belo Horizonte.",
  },
];

export const eventTypes = [
  "Casamento",
  "Debutante (15 anos)",
  "Ensaio pré-wedding",
  "Ensaio pós-wedding",
  "Outro",
];
