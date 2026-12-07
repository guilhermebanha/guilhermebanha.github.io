export interface Project {
  id: string;
  title: string;
  category: {
    en: string;
    pt: string;
  };
  shortDescription: {
    en: string;
    pt: string;
  };
  fullDescription?: {
    en: string[];
    pt: string[];
  };
  technologies: string[];
  isGenuine: boolean;
  isUpcoming?: boolean;
  year: string;
  demoUrl?: string;
  repoUrl?: string;
  specDetails?: {
    en: { label: string; value: string }[];
    pt: { label: string; value: string }[];
  };
}

export const projects: Project[] = [
  {
    id: "aether-portfolio",
    title: "AETHER — Real-Time WebGL Engine & Portfolio",
    category: {
      en: "Graphics Pipeline & Full-Stack Web",
      pt: "Pipeline Gráfico & Desenvolvimento Web",
    },
    shortDescription: {
      en: "Single-page application featuring a custom WebGL vertex-displacement engine, non-blocking shader compilation, and reactive state management.",
      pt: "Aplicação single-page com motor WebGL dedicado para deformação de vértices, compilação de shaders não bloqueante e gestão reativa de estado.",
    },
    fullDescription: {
      en: [
        "Engineered with Three.js, React, and TypeScript, this project implements a hardware-accelerated 3D graphics pipeline inside a modern declarative single-page application.",
        "Features custom GLSL vertex shaders evaluating multi-frequency 3D Simplex noise and trigonometric wave equations directly on the GPU, paired with screen-space Signed Distance Field (SDF) occlusion to preserve dynamic typography legibility.",
        "The UI layer leverages Lenis smooth-scrolling with normalized scroll progression hooks, zero forced-reflow layout caching, and localized state isolation to sustain steady 60 FPS across varied client GPUs.",
      ],
      pt: [
        "Desenvolvido com Three.js, React e TypeScript, este projeto implementa um pipeline gráfico 3D acelerado por hardware dentro de uma aplicação single-page moderna e declarativa.",
        "Apresenta shaders de vértices GLSL customizados que calculam ruído 3D Simplex multifrequência e equações trigonométricas diretamente na GPU, combinados com oclusão SDF em screen-space para garantir legibilidade à tipografia.",
        "A interface utiliza Lenis para scroll suave sincronizado com hooks de progressão normalizada, caching de geometrias para eliminar forced reflows e isolamento de estado para manter 60 FPS estáveis em GPUs heterogéneos.",
      ],
    },
    technologies: ["Three.js", "WebGL / GLSL", "React", "TypeScript", "Tailwind CSS"],
    isGenuine: true,
    year: "2026",
    repoUrl: "https://github.com/guilhermebanha",
    specDetails: {
      en: [
        { label: "Architecture", value: "Modular React + TypeScript SPA" },
        { label: "Graphics Pipeline", value: "Three.js Custom GLSL ShaderMaterial" },
        { label: "Computation", value: "GPU Simplex FBM & Vertex Displacement" },
        { label: "Occlusion System", value: "Screen-Space 2D SDF Text Masking" },
        { label: "Layout Engine", value: "Dirty-flag caching (0ms Forced Reflow)" },
      ],
      pt: [
        { label: "Arquitetura", value: "SPA Modular em React + TypeScript" },
        { label: "Pipeline Gráfico", value: "ShaderMaterial GLSL Customizado em Three.js" },
        { label: "Computação", value: "Simplex FBM & Deformação na GPU" },
        { label: "Sistema de Oclusão", value: "Máscaras de Texto 2D SDF em Screen-Space" },
        { label: "Motor de Layout", value: "Cache por dirty flags (0ms Forced Reflow)" },
      ],
    },
  },
  {
    id: "upcoming-android",
    title: "Android Mobile Architecture Lab",
    category: {
      en: "Native Android & Mobile Engineering",
      pt: "Desenvolvimento Android Nativo",
    },
    shortDescription: {
      en: "Native Android implementation exploring declarative UI patterns, unidirectional data flow (UDF), and Room database persistence.",
      pt: "Implementação nativa Android a explorar padrões de interface declarativa, fluxo de dados unidirecional (UDF) e persistência com Room.",
    },
    fullDescription: {
      en: [
        "Targeted prototype in Kotlin investigating modern Android Architecture Components (AAC), Jetpack Compose declarative UI trees, and Coroutine/Flow asynchronous concurrency.",
        "Implements a clean Model-View-Intent (MVI) unidirectional data flow architecture with offline-first data caching via Room SQLite abstraction and dependency injection.",
      ],
      pt: [
        "Protótipo desenvolvido em Kotlin a investigar os Android Architecture Components (AAC), árvores declarativas de UI em Jetpack Compose e concorrência assíncrona com Coroutines/Flow.",
        "Implementa arquitetura Model-View-Intent (MVI) com fluxo de dados unidirecional, persistência local offline-first através do Room (SQLite) e injeção de dependências.",
      ],
    },
    technologies: ["Kotlin", "Jetpack Compose", "Coroutines", "Room DB"],
    isGenuine: false,
    isUpcoming: true,
    year: "Upcoming",
    specDetails: {
      en: [
        { label: "Platform Runtime", value: "Android SDK / Kotlin JVM" },
        { label: "UI Architecture", value: "Jetpack Compose Declarative Tree" },
        { label: "State Pattern", value: "MVI (Unidirectional Data Flow)" },
        { label: "Local Storage", value: "Room SQLite ORM" },
      ],
      pt: [
        { label: "Runtime da Plataforma", value: "Android SDK / Kotlin JVM" },
        { label: "Arquitetura de UI", value: "Árvore Declarativa em Jetpack Compose" },
        { label: "Padrão de Estado", value: "MVI (Fluxo Unidirecional de Dados)" },
        { label: "Armazenamento Local", value: "Room SQLite ORM" },
      ],
    },
  },
  {
    id: "upcoming-systems",
    title: "Embedded Telemetry & Systems Engineering",
    category: {
      en: "Embedded Systems & Backend Persistence",
      pt: "Sistemas Embebidos & Persistência Backend",
    },
    shortDescription: {
      en: "Microcontroller sensor acquisition, serial telemetry framing protocol, and structured relational persistence in MySQL.",
      pt: "Aquisição de sensores em microcontroladores, protocolo de telemetria série e persistência relacional estruturada em MySQL.",
    },
    fullDescription: {
      en: [
        "Practical systems implementation connecting physical microcontroller nodes (C++/Arduino) to desktop backend services and relational databases.",
        "Focuses on analog-to-digital sensor conversion, interrupt-driven signal sampling, robust serial packet framing with checksum verification, and relational data ingestion in MySQL via C#/.NET data services.",
      ],
      pt: [
        "Implementação prática de sistemas integrando nós de microcontrolador (C++/Arduino) com serviços backend e bases de dados relacionais.",
        "Focado na conversão analógico-digital de sensores, amostragem por interrupções, empacotamento robusto de tramas série com validação de integridade e ingestão de dados em MySQL via C#/.NET.",
      ],
    },
    technologies: ["C++", "Arduino IDE", "C# / .NET", "MySQL"],
    isGenuine: false,
    isUpcoming: true,
    year: "Upcoming",
    specDetails: {
      en: [
        { label: "Hardware Node", value: "Atmega / ARM Microcontroller" },
        { label: "Serial Protocol", value: "UART Packet Framing with Checksum" },
        { label: "Relational Storage", value: "MySQL 3NF Normalized Schema" },
        { label: "Ingestion Service", value: "C# / .NET Data Pipeline" },
      ],
      pt: [
        { label: "Nó de Hardware", value: "Microcontrolador Atmega / ARM" },
        { label: "Protocolo Série", value: "Tramas UART com Verificação de Checksum" },
        { label: "Base de Dados", value: "Esquema Relacional MySQL em 3FN" },
        { label: "Serviço de Ingestão", value: "Pipeline de Dados em C# / .NET" },
      ],
    },
  },
];
