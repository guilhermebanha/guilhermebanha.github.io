export type Language = 'en' | 'pt';

export interface Translations {
  nav: {
    wordmark: string;
    work: string;
    experiments: string;
    about: string;
    contact: string;
    cvButton: string;
    menuOpen: string;
    menuClose: string;
    switchLang: string;
    themeToggle: string;
  };
  hero: {
    headline: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
  };
  work: {
    headline: string;
    subheadline: string;
    viewDetails: string;
    technologies: string;
    category: string;
    status: string;
    liveDemo: string;
    sourceCode: string;
    closeModal: string;
    keySpecs: string;
    upcomingTag: string;
    genuineTag: string;
    placeholderTitle: string;
    placeholderSubtitle: string;
  };
  experiments: {
    title: string;
    description: string;
    waveIntensity: string;
    deformationAmplitude: string;
    lightIntensity: string;
    animationSpeed: string;
    presetsTitle: string;
    presetEthereal: string;
    presetFlow: string;
    presetStillness: string;
    resetButton: string;
    touchHint: string;
  };
  about: {
    headline: string;
    lead: string;
    subLead: string;
    educationTitle: string;
    educationStatus: string;
    locationTitle: string;
    locationValue: string;
    skillsTitle: string;
    skillsSubtext: string;
  };
  contact: {
    headline: string;
    subheadline: string;
    emailLabel: string;
    locationLabel: string;
    networkLabel: string;
    sendEmailBtn: string;
    copyBtn: string;
    copiedBtn: string;
  };
  footer: {
    colophon: string;
    coordinates: string;
    backToTop: string;
  };
  webglFallback: {
    title: string;
    description: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      wordmark: "GUILHERME BANHA",
      work: "Projects",
      experiments: "Playground",
      about: "Engineering",
      contact: "Contact",
      cvButton: "Curriculum Vitae",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      switchLang: "Mudar para Português",
      themeToggle: "Toggle display theme",
    },
    hero: {
      headline: "Modern software engineering with real-time systems.",
      supporting: "Informatics Engineering student focused on full-stack application development, modern technologies, and software patterns.",
      primaryCta: "Explore technical projects",
      secondaryCta: "Get in touch",
    },
    work: {
      headline: "Software projects",
      subheadline: "Documented implementations of projects, their architecture, and functionality.",
      viewDetails: "Inspect Architecture",
      technologies: "Core Stack & Libraries",
      category: "System Domain",
      status: "Lifecycle Status",
      liveDemo: "Launch Application",
      sourceCode: "Source Repository",
      closeModal: "Close Specification",
      keySpecs: "System Architecture",
      upcomingTag: "In Development",
      genuineTag: "Active Implementation",
      placeholderTitle: "Projects in Progress",
      placeholderSubtitle: "New projects will be added here soon.",
    },
    experiments: {
      title: "Play with the background",
      description: "If you feel like experimenting, the controls next to this let you adjust how the background moves, shifts, and lights up. Try a preset or adjust the sliders.",
      waveIntensity: "Spatial Wave Frequency",
      deformationAmplitude: "Vertex Displacement Scale",
      lightIntensity: "Fresnel Refraction Scale",
      animationSpeed: "Temporal Delta (Δt)",
      presetsTitle: "Shader Profiles",
      presetEthereal: "Harmonic Profile",
      presetFlow: "Turbulent Current",
      presetStillness: "Minimal Frequency",
      resetButton: "Reset",
      touchHint: "Adjust the sliders to dynamically change the page animation.",
    },
    about: {
      headline: "Solid programming foundations and structured code execution.",
      lead: "I'm Guilherme Banha, an Informatics Engineering student based in Barreiro, Portugal. My focus is on building software solutions and application development.",
      subLead: "I approach software with a focus on code maintainability, clean architectural separation, and genuine understanding of the underlying systems rather than superficial abstractions.",
      educationTitle: "Academic Degree",
      educationStatus: "Currently pursuing a BSc in Informatics Engineering.",
      locationTitle: "Location",
      locationValue: "Barreiro, Portugal (GMT / Lisbon)",
      skillsTitle: "Development Stack",
      skillsSubtext: "Practical proficiency in programming languages, frameworks, and database engines implemented in academic coursework and independent projects.",
    },
    contact: {
      headline: "Let's discuss technical challenges and new projects.",
      subheadline: "Available for internships, junior software engineering roles, and technical collaborations. Feel free to reach out directly.",
      emailLabel: "Email Communication",
      locationLabel: "Base Location",
      networkLabel: "Technical Profiles",
      sendEmailBtn: "Send Email",
      copyBtn: "Copy address",
      copiedBtn: "Copied to clipboard!",
    },
    footer: {
      colophon: "Engineered with AI and built using Three.js, React, TypeScript & Tailwind CSS.",
      coordinates: "Barreiro, Portugal · 38°39'N 9°04'W",
      backToTop: "Return to Top ↑",
    },
    webglFallback: {
      title: "WebGL Hardware Acceleration Inactive",
      description: "Rendering high-precision parametric vector fallback. All interface controls, technical specifications, and project details remain fully accessible.",
    },
  },
  pt: {
    nav: {
      wordmark: "GUILHERME BANHA",
      work: "Projetos",
      experiments: "Playground",
      about: "Engenharia",
      contact: "Contacto",
      cvButton: "Curriculum Vitae",
      menuOpen: "Abrir menu",
      menuClose: "Fechar menu",
      switchLang: "Switch to English",
      themeToggle: "Alternar tema visual",
    },
    hero: {
      headline: "Engenharia de software moderna com sistemas em tempo real.",
      supporting: "Estudante de Engenharia Informática focado no desenvolvimento de aplicações full-stack, tecnologias e padrões modernos de software.",
      primaryCta: "Explorar projetos técnicos",
      secondaryCta: "Entrar em contacto",
    },
    work: {
      headline: "Projetos de software",
      subheadline: "Implementações documentadas de projetos, arquitetura e funcionalidade dos mesmos.",
      viewDetails: "Inspecionar Arquitetura",
      technologies: "Stack Principal & Bibliotecas",
      category: "Domínio de Sistema",
      status: "Estado do Ciclo de Vida",
      liveDemo: "Executar Aplicação",
      sourceCode: "Repositório de Código",
      closeModal: "Fechar Especificação",
      keySpecs: "Arquitetura do Sistema",
      upcomingTag: "Em Desenvolvimento",
      genuineTag: "Implementação Ativa",
      placeholderTitle: "Projetos em Criação",
      placeholderSubtitle: "Novos projetos serão adicionados aqui em breve.",
    },
    experiments: {
      title: "Experimente o fundo",
      description: "Se quiser experimentar, os controlos ao lado permitem mudar o movimento, a forma e a luz do fundo. Pode testar um dos perfis ou ajustar os seletores.",
      waveIntensity: "Frequência de Onda Espacial",
      deformationAmplitude: "Escala de Deslocamento de Vértices",
      lightIntensity: "Escala de Refração Fresnel",
      animationSpeed: "Delta Temporal (Δt)",
      presetsTitle: "Perfis de Shader",
      presetEthereal: "Perfil Harmónico",
      presetFlow: "Fluxo Turbulento",
      presetStillness: "Frequência Mínima",
      resetButton: "Repor",
      touchHint: "Ajuste os seletores para alterar dinamicamente a animação da página.",
    },
    about: {
      headline: "Bases sólidas de programação e execução de código de forma estruturada.",
      lead: "Sou o Guilherme Banha, estudante de Engenharia Informática, residente do Barreiro, Portugal. O meu foco reside na construção de soluções de software e desenvolvimento de aplicações.",
      subLead: "Abordo o desenvolvimento de software priorizando a manutenibilidade do código, a separação clara de responsabilidades e o domínio dos sistemas subjacentes em vez de abstrações superficiais.",
      educationTitle: "Grau Académico",
      educationStatus: "A frequentar Licenciatura em Engenharia Informática.",
      locationTitle: "Localização",
      locationValue: "Barreiro, Portugal (GMT / Lisboa)",
      skillsTitle: "Stack de desenvolvimento",
      skillsSubtext: "Domínio prático de linguagens de programação, frameworks e motores de bases de dados implementados em contexto curricular e projetos autónomos.",
    },
    contact: {
      headline: "Disponível para discutir desafios técnicos e novos projetos.",
      subheadline: "Disponível para estágios, funções de engenharia de software júnior e colaboração em projetos de desenvolvimento. Entre em contacto direto.",
      emailLabel: "Comunicação por Email",
      locationLabel: "Localização Base",
      networkLabel: "Perfis Técnicos",
      sendEmailBtn: "Enviar Email",
      copyBtn: "Copiar endereço",
      copiedBtn: "Copiado para a área de transferência!",
    },
    footer: {
      colophon: "Desenvolvido com IA e recurso a Three.js, React, TypeScript & Tailwind CSS.",
      coordinates: "Barreiro, Portugal · 38°39'N 9°04'W",
      backToTop: "Voltar ao Início ↑",
    },
    webglFallback: {
      title: "Aceleração de Hardware WebGL Inativa",
      description: "A apresentar vetor paramétrico de alta precisão como alternativa. Todo o conteúdo técnico, navegação e especificações de projetos permanecem totalmente acessíveis.",
    },
  },
};
