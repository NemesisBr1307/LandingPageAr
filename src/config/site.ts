export type WhatsAppMessageKey = 'default' | 'cleaning' | 'installation' | 'maintenance';

export type ServiceIconKey = 'sparkles' | 'wrench' | 'shield-check';
export type DifferentialIconKey = 'shield' | 'clock' | 'layers' | 'file-check';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  iconKey: ServiceIconKey;
  ctaLabel: string;
  whatsappMessageKey: WhatsAppMessageKey;
  featured?: boolean;
}

export interface DifferentialItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  iconKey: DifferentialIconKey;
  colSpanClass: string;
  highlight?: boolean;
  showBrands?: boolean;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  serviceTag: string;
  rating: number;
  dateLabel: string;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    shortTagline: string;
    /** Preencha com "/images/logo.svg" ou URL da imagem quando a marca oficial estiver pronta */
    logoUrl?: string;
    logoAlt: string;
  };
  contact: {
    whatsappNumber: string;
    whatsappDisplay: string;
    serviceArea: string;
    cities: string[];
    availability: string;
    availabilityShort: string;
  };
  whatsappMessages: Record<WhatsAppMessageKey, string>;
  navigation: NavLinkItem[];
  hero: {
    badge: string;
    headline: string;
    subtitle: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    trustBadges: string[];
    media: {
      /** Substitua o arquivo public/images/hero-ac.jpg mantendo o mesmo nome ou altere o caminho aqui */
      imageUrl: string;
      imageAlt: string;
      captionTitle: string;
      captionSubtitle: string;
    };
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  services: ServiceItem[];
  differentialsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  differentials: {
    items: DifferentialItem[];
    brands: string[];
  };
  beforeAfter: {
    eyebrow: string;
    title: string;
    subtitle: string;
    instruction: string;
    beforeLabel: string;
    afterLabel: string;
    /** Substitua public/images/before-cleaning.jpg e after-cleaning.jpg pelas suas fotos reais */
    beforeImageUrl: string;
    afterImageUrl: string;
    beforeAlt: string;
    afterAlt: string;
    highlights: string[];
    ctaLabel: string;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: StepItem[];
  };
  testimonials: {
    /** Altere para false para ocultar toda a seção de depoimentos antes de coletar avaliações reais */
    enabled: boolean;
    eyebrow: string;
    title: string;
    subtitle: string;
    ratingSummary: string;
    ratingSourceLabel: string;
    items: TestimonialItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  finalCta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    buttonLabel: string;
    supportingNote: string;
  };
  footer: {
    description: string;
    ctaLabel: string;
    copyrightSuffix: string;
  };
}

/**
 * CONFIGURAÇÃO CENTRAL DA LANDING PAGE
 * Edite apenas este arquivo para atualizar marca, logo, WhatsApp, serviços,
 * visibilidade dos depoimentos e caminhos de imagens.
 */
export const siteConfig: SiteConfig = {
  brand: {
    name: 'Climatização & Ar-Condicionado',
    shortTagline: 'Serviços Técnicos',
    logoUrl: undefined,
    logoAlt: 'Logo Climatização & Ar-Condicionado',
  },
  contact: {
    whatsappNumber: '5519994346251',
    whatsappDisplay: '(19) 99434-6251',
    serviceArea: 'Hortolândia, Campinas e região',
    cities: ['Hortolândia', 'Campinas', 'Sumaré', 'Monte Mor', 'Paulínia'],
    availability: 'Atendimento sob agendamento com horários flexíveis',
    availabilityShort: 'Atendimento sob agendamento via WhatsApp',
  },
  whatsappMessages: {
    default:
      'Olá! Gostaria de solicitar um orçamento para serviço de ar-condicionado em Hortolândia/Campinas e região.',
    cleaning:
      'Olá! Gostaria de um orçamento para limpeza e higienização completa do meu ar-condicionado.',
    installation:
      'Olá! Gostaria de um orçamento para instalação de ar-condicionado.',
    maintenance:
      'Olá! Meu ar-condicionado está precisando de manutenção/conserto e gostaria de agendar uma avaliação.',
  },
  navigation: [
    { label: 'Serviços', href: '#servicos' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Como Funciona', href: '#como-funciona' },
    { label: 'Dúvidas', href: '#duvidas' },
  ],
  hero: {
    badge: 'Atendimento sob agendamento em Hortolândia, Campinas e região',
    headline: 'Seu ar-condicionado limpo, gelando bem e sem dor de cabeça',
    subtitle:
      'Especialista em limpeza e higienização profunda, instalação profissional e manutenção preventiva e corretiva para aparelhos Split e Inverter — com cuidado total no seu ambiente.',
    primaryCtaLabel: 'Pedir orçamento no WhatsApp',
    secondaryCtaLabel: 'Ver Serviços',
    trustBadges: [
      'Garantia no serviço',
      'Ambiente limpo sem sujeira',
      'Horários flexíveis sob agendamento',
    ],
    media: {
      imageUrl: '/images/hero-ac.jpg',
      imageAlt: 'Aparelho de ar-condicionado Split Inverter instalado em sala limpa e moderna',
      captionTitle: 'Conforto térmico e ar mais puro',
      captionSubtitle: 'Split e Inverter residencial e comercial',
    },
  },
  servicesSection: {
    eyebrow: 'Soluções Completas',
    title: 'O que você precisa para o seu ar-condicionado hoje?',
    subtitle:
      'Atendimento técnico direto com quem executa o serviço — do diagnóstico honesto ao acabamento limpo.',
  },
  services: [
    {
      id: 'higienizacao',
      title: 'Limpeza e Higienização Completa',
      subtitle: 'Ar puro e mais economia na conta de luz',
      description:
        'Remoção profunda de fungos, bactérias, ácaros e mau cheiro acumulados na evaporadora, filtros e turbina, devolvendo o frescor e a eficiência do aparelho.',
      highlights: [
        'Elimina mau cheiro, mofo e agentes alérgicos',
        'Melhora a qualidade do ar para sua família',
        'Reduz o esforço do compressor e economiza energia',
        'Uso de bolsa coletora para não sujar paredes nem móveis',
      ],
      iconKey: 'sparkles',
      ctaLabel: 'Orçar Higienização',
      whatsappMessageKey: 'cleaning',
      featured: true,
    },
    {
      id: 'instalacao',
      title: 'Instalação Profissional',
      subtitle: 'Padrão técnico que protege a vida útil do aparelho',
      description:
        'Instalação realizada conforme as normas dos fabricantes para garantir rendimento máximo, evitar vazamentos futuros e preservar o funcionamento do sistema.',
      highlights: [
        'Vácuo no sistema com bomba de vácuo profissional',
        'Teste de estanqueidade contra vazamentos de gás',
        'Acabamento limpo, discreto e bem alinhado',
        'Dimensionamento adequado para modelos Split e Inverter',
      ],
      iconKey: 'wrench',
      ctaLabel: 'Orçar Instalação',
      whatsappMessageKey: 'installation',
    },
    {
      id: 'manutencao',
      title: 'Manutenção Preventiva e Corretiva',
      subtitle: 'Diagnóstico preciso e conserto sem enrolação',
      description:
        'Avaliação técnica completa para identificar a causa real do problema e resolver com transparência, devolvendo o conforto do seu espaço.',
      highlights: [
        'Aparelho não está gelando ou perdendo rendimento',
        'Vazamento de água, barulho excessivo ou erro no visor',
        'Teste de pressão, recarga de gás e correção de fuga',
        'Substituição de capacitores, sensores e componentes',
      ],
      iconKey: 'shield-check',
      ctaLabel: 'Solicitar Manutenção',
      whatsappMessageKey: 'maintenance',
    },
  ],
  differentialsSection: {
    eyebrow: 'Por que escolher nosso serviço?',
    title: 'Cuidado técnico de verdade em cada detalhe do atendimento',
    subtitle:
      'Sem pressa, sem bagunça e sem surpresas na hora de pagar. Você combina tudo com clareza antes da visita.',
  },
  differentials: {
    items: [
      {
        id: 'protecao',
        title: 'Proteção total do ambiente',
        description:
          'Durante a higienização ou instalação, protegemos paredes, pisos, camas e móveis com bolsa coletora própria e lona de proteção. Você recebe o aparelho limpo e o cômodo intacto.',
        tag: 'Zero Bagunça',
        iconKey: 'shield',
        colSpanClass: 'md:col-span-7',
        highlight: true,
      },
      {
        id: 'agendamento',
        title: 'Agendamento flexível',
        description:
          'Sem engessamento de horário comercial rígido. Conversamos direto pelo WhatsApp para encaixar a visita no dia e horário que funcionam melhor na sua rotina.',
        tag: 'Sob Medida',
        iconKey: 'clock',
        colSpanClass: 'md:col-span-5',
      },
      {
        id: 'transparencia',
        title: 'Transparência total no orçamento',
        description:
          'Diagnóstico honesto explicado em linguagem simples. Passamos o valor claro antes de iniciar qualquer serviço — nada de taxas escondidas ou trocas desnecessárias.',
        tag: 'Sem Surpresas',
        iconKey: 'file-check',
        colSpanClass: 'md:col-span-5',
      },
      {
        id: 'multimarcas',
        title: 'Atendimento multimarcas (Split e Inverter)',
        description:
          'Experiência prática com equipamentos convencionais e tecnologia Inverter das principais fabricantes do mercado.',
        tag: 'Multimarcas',
        iconKey: 'layers',
        colSpanClass: 'md:col-span-7',
        showBrands: true,
      },
    ],
    brands: [
      'LG',
      'Samsung',
      'Daikin',
      'Midea',
      'Gree',
      'Electrolux',
      'Consul',
      'Springer',
      'Fujitsu',
    ],
  },
  beforeAfter: {
    eyebrow: 'Resultado Visível',
    title: 'Veja a diferença de uma higienização profunda na evaporadora',
    subtitle:
      'Arraste o controle abaixo para comparar o estado da serpentina e da turbina antes e depois da limpeza técnica.',
    instruction: 'Arraste para comparar',
    beforeLabel: 'Antes',
    afterLabel: 'Depois',
    beforeImageUrl: '/images/before-cleaning.jpg',
    afterImageUrl: '/images/after-cleaning.jpg',
    beforeAlt: 'Evaporadora e turbina de ar-condicionado Split com acúmulo de poeira e fungos antes da higienização',
    afterAlt: 'Evaporadora e turbina de ar-condicionado Split totalmente limpas e higienizadas após o serviço',
    highlights: [
      'Serpentina desobstruída para gelar mais rápido',
      'Turbina livre de poeira incrustada e mofo',
      'Fim do cheiro desagradável ao ligar o aparelho',
    ],
    ctaLabel: 'Quero higienizar meu aparelho',
  },
  howItWorks: {
    eyebrow: 'Como Funciona',
    title: 'Do primeiro contato ao ar gelando em 3 passos simples',
    subtitle:
      'Processo direto e sem burocracia para você resolver tudo pelo celular.',
    steps: [
      {
        number: '01',
        title: 'Chame no WhatsApp',
        description:
          'Conte rapidamente o que precisa — limpeza, instalação ou algum defeito — e informe seu bairro ou cidade.',
      },
      {
        number: '02',
        title: 'Combine orçamento e horário',
        description:
          'Passamos as orientações e alinhamos valores e o melhor dia e horário para atender você com flexibilidade.',
      },
      {
        number: '03',
        title: 'Serviço executado com garantia',
        description:
          'Realizamos o atendimento com proteção do local, testes de funcionamento e garantia no serviço prestado.',
      },
    ],
  },
  testimonials: {
    enabled: true,
    eyebrow: 'Avaliações de Clientes',
    title: 'Quem já agendou recomenda o capricho no serviço',
    subtitle:
      'Atendimento bem avaliado em limpeza, instalação e manutenção em Hortolândia, Campinas e região.',
    ratingSummary: '5,0',
    ratingSourceLabel: 'Avaliação média no atendimento local',
    items: [
      {
        id: 'dep-higienizacao',
        name: 'Mariana Oliveira',
        location: 'Jardim Amanda • Hortolândia',
        serviceTag: 'Limpeza e Higienização',
        rating: 5,
        dateLabel: 'Atendimento recente',
        text: 'Meu ar estava com cheiro forte toda vez que ligava. Fizeram a higienização com bolsa coletora, não molhou nada a parede do quarto e o aparelho voltou a gelar muito rápido.',
      },
      {
        id: 'dep-instalacao',
        name: 'Rafael Mendes',
        location: 'Barão Geraldo • Campinas',
        serviceTag: 'Instalação Inverter',
        rating: 5,
        dateLabel: 'Atendimento recente',
        text: 'Combinamos o horário pelo WhatsApp e foram super pontuais. Instalação muito bem acabada, usaram bomba de vácuo e deixaram tudo testado e limpo antes de ir embora.',
      },
      {
        id: 'dep-manutencao',
        name: 'Carlos Eduardo Silva',
        location: 'Parque dos Pinheiros • Hortolândia',
        serviceTag: 'Manutenção Corretiva',
        rating: 5,
        dateLabel: 'Atendimento recente',
        text: 'O Split do escritório começou a pingar água e parar de gelar. Identificaram o entupimento e o problema elétrico na hora, passaram o valor antes e resolveram no mesmo atendimento.',
      },
    ],
  },
  faq: {
    eyebrow: 'Dúvidas Frequentes',
    title: 'Perguntas comuns antes de agendar',
    subtitle:
      'Se ainda ficar alguma dúvida específica sobre o seu aparelho, é só chamar no WhatsApp.',
    items: [
      {
        id: 'agendamento',
        question: 'Como funciona o agendamento e os horários de atendimento?',
        answer:
          'O atendimento é feito 100% sob agendamento, com horários flexíveis combinados diretamente pelo WhatsApp de acordo com a sua disponibilidade e a nossa rota em Hortolândia, Campinas e região.',
      },
      {
        id: 'defeitos',
        question: 'Meu ar-condicionado não está gelando ou está pingando água, vocês consertam?',
        answer:
          'Sim. Fazemos o diagnóstico técnico completo para identificar a causa — como dreno entupido, falta de higienização, vazamento ou falha em componente — e apresentamos o orçamento transparente antes de executar o reparo.',
      },
      {
        id: 'sujeira',
        question: 'A higienização faz sujeira na parede ou nos móveis?',
        answer:
          'Não. Utilizamos bolsa coletora específica acoplada ao aparelho e proteção para móveis e parede próxima. Toda a água e sujeira da lavagem descem direto para o reservatório, mantendo o cômodo limpo.',
      },
      {
        id: 'frequencia',
        question: 'De quanto em quanto tempo devo fazer a limpeza?',
        answer:
          'Para uso residencial comum, recomenda-se a higienização completa a cada 6 a 12 meses. Já em ambientes comerciais, clínicas ou quartos com uso diário intenso (ou presença de pets e pessoas alérgicas), o ideal é a cada 3 a 6 meses.',
      },
      {
        id: 'marcas-inverter',
        question: 'Vocês atendem modelos Inverter e todas as marcas?',
        answer:
          'Sim. Trabalhamos com aparelhos convencionais e Inverter das principais marcas do mercado, incluindo LG, Samsung, Daikin, Midea, Gree, Electrolux, Consul, Springer e Fujitsu.',
      },
      {
        id: 'pagamento',
        question: 'Quais formas de pagamento aceitam?',
        answer:
          'Atualmente trabalhamos com pagamento via Pix, realizado após a conclusão e conferência do serviço. Caso precise verificar outra condição de pagamento, consulte nossa disponibilidade diretamente pelo WhatsApp antes de agendar.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Agendamento Rápido',
    title: 'Pronto para deixar seu ar-condicionado funcionando como novo?',
    subtitle:
      'Chame agora no WhatsApp para tirar dúvidas, pedir um orçamento sem compromisso ou combinar o melhor horário na sua região.',
    buttonLabel: 'Chamar no WhatsApp agora',
    supportingNote: 'Atendimento em Hortolândia, Campinas, Sumaré, Monte Mor e Paulínia',
  },
  footer: {
    description:
      'Limpeza, higienização, instalação e manutenção preventiva e corretiva para equipamentos Split e Inverter.',
    ctaLabel: 'Falar no WhatsApp',
    copyrightSuffix: 'Todos os direitos reservados.',
  },
};
