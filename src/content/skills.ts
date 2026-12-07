export interface SkillCategory {
  id: string;
  name: {
    en: string;
    pt: string;
  };
  description: {
    en: string;
    pt: string;
  };
  skills: {
    name: string;
    annotation?: string;
  }[];
}

/**
 * Technologies Guilherme Banha has worked with during his studies and personal learning.
 * Presented honestly without artificial proficiency ratings or percentage bars.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "web",
    name: {
      en: "Web",
      pt: "Web",
    },
    description: {
      en: "Foundational technologies explored for structured markup, styling, and client-side logic.",
      pt: "Tecnologias base exploradas para marcação estruturada, estilização e lógica do lado do cliente.",
    },
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
    ],
  },
  {
    id: "programming",
    name: {
      en: "Programming Languages",
      pt: "Linguagens de Programação",
    },
    description: {
      en: "Object-oriented and statically typed languages used in academic coursework and personal projects.",
      pt: "Linguagens orientadas a objetos e com tipagem estática utilizadas em contexto académico e projetos pessoais.",
    },
    skills: [
      { name: "C#" },
      { name: "Java" },
      { name: "Kotlin" },
    ],
  },
  {
    id: "mobile",
    name: {
      en: "Mobile Development",
      pt: "Desenvolvimento Móvel",
    },
    description: {
      en: "Modern Android ecosystem and declarative UI toolkit experimentation.",
      pt: "Ecossistema moderno de Android e experimentação com kits de interface declarativa.",
    },
    skills: [
      { name: "Jetpack Compose" },
    ],
  },
  {
    id: "databases",
    name: {
      en: "Databases",
      pt: "Bases de Dados",
    },
    description: {
      en: "Relational database querying, schema structuring, and data integrity.",
      pt: "Interrogação de bases de dados relacionais, estruturação de esquemas e integridade de dados.",
    },
    skills: [
      { name: "MySQL" },
    ],
  },
];
