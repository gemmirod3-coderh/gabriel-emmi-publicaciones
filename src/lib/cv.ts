// Author-approved CV text (Spanish is canonical; English is a faithful translation).
// Never add institutions, dates, roles or credentials beyond what the author declared.
type Group = { title: string; items: string[] };
type Link = { label: string; url: string };

export type CvContent = {
  heading: string;
  subtitle: string;
  tagline: string;
  sections: {
    profile: string; education: string; cop: string; business: string; research: string;
    lines: string; models: string; output: string; ids: string;
  };
  profile: string;
  education: string[];
  cop: { title: string; items: string[]; linksLabel: string; links: Link[]; linksNote: string };
  business: { title: string; description: string; areasLabel: string; areas: string[] };
  research: Group[];
  lines: string[];
  models: { intro: string; items: string[]; phases: string[]; phasesLabel: string; domains: string };
  output: { interpersonal: string; som: string; book: string; zenodo: string; somNote: string };
  siteLabel: string;
  knowsAbout: string[];
};

const LINKS_COP = [
  { label: "UNFCCC — The Paris Agreement", url: "https://unfccc.int/process-and-meetings/the-paris-agreement" },
  { label: "United Nations Treaty Collection", url: "https://treaties.un.org/" },
] as const;

export const CV: Record<"es" | "en", CvContent> = {
  es: {
    heading: "GABRIEL BERNARDO EMMI RODRÍGUEZ",
    subtitle: "Currículum académico, profesional y de investigación",
    tagline: "Ingeniero electrónico · Negociador profesional · Empresario · Investigador independiente · Escritor",
    sections: {
      profile: "1. Perfil profesional y académico", education: "2. Formación académica",
      cop: "3. Experiencia internacional en negociación", business: "4. Trayectoria empresarial y profesional",
      research: "5. Áreas de investigación independiente", lines: "6. Líneas específicas de investigación",
      models: "7. Integración interdisciplinaria y desarrollo de modelos propios",
      output: "8. Producción intelectual y publicaciones", ids: "9. Identificadores académicos",
    },
    profile:
      "Ingeniero electrónico, negociador profesional, empresario, investigador independiente y escritor. Su trayectoria integra la ingeniería, la negociación y el desarrollo empresarial con la investigación interdisciplinaria sobre ciencias del comportamiento, psicología social, economía conductual, neurociencia, ciencias cognitivas, relaciones interpersonales y sistemas adaptativos. Su trabajo busca desarrollar marcos conceptuales y modelos para comprender la formación de juicios, la percepción de la realidad personal y social, la toma de decisiones y la dinámica de las relaciones humanas.",
    education: [
      "Ingeniero electrónico — Facultad de Ingeniería, Universidad Nacional de Mar del Plata.",
      "Negociador profesional — formación de posgrado en Negociación, de tres años de duración, Universidad Católica Argentina (UCA).",
    ],
    cop: {
      title: "Acuerdo de París sobre cambio climático — COP21, París, Francia — 2015.",
      items: [
        "Participación como negociador externo en el proceso de negociación internacional del Acuerdo de París sobre cambio climático, desarrollado en el marco de la 21.ª Conferencia de las Partes de la Convención Marco de las Naciones Unidas sobre el Cambio Climático (COP21).",
        "La COP21 constituyó el ámbito multilateral en el que se desarrollaron las negociaciones entre los países participantes y que culminaron con la adopción del Acuerdo de París el 12 de diciembre de 2015.",
      ],
      linksLabel: "Enlaces institucionales:",
      links: [
        { label: "Convención Marco de las Naciones Unidas sobre el Cambio Climático", url: LINKS_COP[0].url },
        { label: "Naciones Unidas — United Nations Treaty Collection", url: LINKS_COP[1].url },
      ],
      linksNote: "Estos enlaces documentan el proceso de negociación y la adopción del acuerdo.",
    },
    business: {
      title: "Fundador de Launic Autotrónica — 2002.",
      description:
        "Empresa de soluciones de ingeniería electrónica y consultoría fundada y desarrollada por Gabriel Emmi. Se ha consolidado como líder y referencia en su rubro en Argentina.",
      areasLabel: "Áreas de actividad:",
      areas: [
        "Dirección y desarrollo de una empresa de ingeniería.",
        "Consultoría y desarrollo de soluciones de ingeniería electrónica.",
        "Análisis y resolución de problemas complejos.",
        "Desarrollo de servicios y soluciones técnicas.",
        "Gestión, toma de decisiones y dirección empresarial.",
        "Negociación, construcción de acuerdos y gestión de intereses.",
      ],
    },
    research: [
      { title: "Ciencias del comportamiento y psicología", items: [
        "Psicología del comportamiento y psicología social.", "Percepción e interpretación de la realidad.",
        "Formación de juicios y evaluaciones.", "Influencia del contexto sobre la conducta.",
        "Identidad, autoconcepto y representación personal.", "Atención, relevancia y saliencia.", "Sesgos cognitivos."] },
      { title: "Economía conductual y toma de decisiones", items: [
        "Economía conductual y procesos de decisión.", "Heurísticas y sesgos.", "Comparación y valoración relativa.",
        "Juicios contextuales.", "Evaluación de alternativas y estándares.", "Oportunidades y expectativas."] },
      { title: "Neurociencia y ciencias cognitivas", items: [
        "Neurociencia vinculada al comportamiento.", "Procesamiento de información y modelos mentales.",
        "Atención y selección de información.", "Incertidumbre y predicción.", "Mecanismos cognitivos."] },
      { title: "Relaciones interpersonales y dinámica social", items: [
        "Comparación social y valor interpersonal.", "Grupos de referencia y estándares.",
        "Percepción y evaluación de otras personas.", "Dinámicas grupales y confianza.", "Identidad relacional y vínculos."] },
      { title: "Negociación, persuasión e influencia", items: [
        "Teoría y práctica de la negociación.", "Psicología de la negociación.", "Persuasión e influencia.",
        "Comunicación estratégica.", "Encuadre y contexto.", "Intereses, conflictos y acuerdos.", "Interacción y toma de decisiones."] },
      { title: "Sistemas adaptativos e infraestructuras digitales", items: [
        "Infraestructuras adaptativas.", "Selección y personalización.", "Sistemas de recomendación.",
        "Modelado de usuarios y observadores.", "Contextos de referencia.", "Selección algorítmica y exposición diferencial.",
        "Bucles de retroalimentación.", "Relación entre selección de información y percepción/evaluación humana."] },
    ],
    lines: [
      "Comparación social y selección de estándares.", "Juicio contextual basado en rango y frecuencia.",
      "Formación de conjuntos considerados.", "Personalización de oportunidades de comparación social.",
      "Bucles de retroalimentación en sistemas adaptativos.", "Configuración adaptativa del contexto de referencia.",
      "Líneas vinculadas al marco conceptual del Sesgo del Observador Modelado (SOM).",
    ],
    models: {
      intro: "La integración de la ingeniería, las ciencias cognitivas, la psicología social, la economía conductual, la neurociencia y la negociación dio lugar al desarrollo de marcos conceptuales propios.",
      items: [
        "Relatividad Interpersonal: primera formulación del enfoque.",
        "Ingeniería Interpersonal: arquitectura conceptual que integra y organiza los desarrollos interdisciplinarios.",
        "Fase 0 — Inteligencia relacional.",
      ],
      phasesLabel: "Arquitectura de 16 fases:",
      phases: ["Relatividad", "Fuentes de comparación", "Diferenciación", "Atención", "Saliencia", "Foco causal", "Modelo mental",
        "Incertidumbre", "Mapeo identitario", "Labels o etiquetas", "Autoría", "Compromisos", "Espiral", "Confirmación", "Visión estructural", "Extinción"],
      domains: "Dominios de aplicación conceptual: relaciones interpersonales y grupales, negociación, ventas y dinámicas de atracción interpersonal.",
    },
    output: {
      interpersonal: "Ingeniería Interpersonal — libro y marco conceptual fundacional.",
      som: "Working paper teórico, versión 3.0 (2026). Trabajo teórico, sin datos empíricos propios y sin revisión por pares.",
      book: "Libro (2026).",
      zenodo: "Registro Zenodo",
      somNote: "",
    },
    siteLabel: "Sitio de publicaciones",
    knowsAbout: ["Ciencias del comportamiento", "Psicología social", "Economía conductual", "Neurociencia", "Ciencias cognitivas",
      "Negociación", "Relaciones interpersonales", "Sistemas adaptativos", "Infraestructuras digitales adaptativas"],
  },
  en: {
    heading: "GABRIEL BERNARDO EMMI RODRÍGUEZ",
    subtitle: "Academic, professional and research curriculum vitae",
    tagline: "Electronic engineer · Professional negotiator · Entrepreneur · Independent researcher · Writer",
    sections: {
      profile: "1. Professional and academic profile", education: "2. Academic education",
      cop: "3. International negotiation experience", business: "4. Business and professional career",
      research: "5. Independent research areas", lines: "6. Specific research lines",
      models: "7. Interdisciplinary integration and development of original models",
      output: "8. Intellectual output and publications", ids: "9. Academic identifiers",
    },
    profile:
      "Electronic engineer, professional negotiator, entrepreneur, independent researcher and writer. His career integrates engineering, negotiation and business development with interdisciplinary research on the behavioral sciences, social psychology, behavioral economics, neuroscience, cognitive science, interpersonal relationships and adaptive systems. His work seeks to develop conceptual frameworks and models for understanding judgment formation, the perception of personal and social reality, decision-making and the dynamics of human relationships.",
    education: [
      "Electronic Engineer — Faculty of Engineering, Universidad Nacional de Mar del Plata.",
      "Professional negotiator — three-year postgraduate program in Negotiation, Universidad Católica Argentina (UCA).",
    ],
    cop: {
      title: "Paris Agreement on climate change — COP21, Paris, France — 2015.",
      items: [
        "Participation as an external negotiator in the international negotiation process of the Paris Agreement on climate change, held within the framework of the 21st Conference of the Parties to the United Nations Framework Convention on Climate Change (COP21).",
        "COP21 was the multilateral setting in which the negotiations among the participating countries took place, culminating in the adoption of the Paris Agreement on 12 December 2015.",
      ],
      linksLabel: "Institutional links:",
      links: [
        { label: "United Nations Framework Convention on Climate Change", url: LINKS_COP[0].url },
        { label: "United Nations — United Nations Treaty Collection", url: LINKS_COP[1].url },
      ],
      linksNote: "These links document the negotiation process and the adoption of the agreement.",
    },
    business: {
      title: "Founder of Launic Autotrónica — 2002.",
      description:
        "Electronic engineering solutions and consulting company founded and developed by Gabriel Emmi. It has become established as a leader and reference in its field in Argentina.",
      areasLabel: "Areas of activity:",
      areas: [
        "Management and development of an engineering company.",
        "Consulting and development of electronic engineering solutions.",
        "Analysis and resolution of complex problems.",
        "Development of technical services and solutions.",
        "Management, decision-making and business leadership.",
        "Negotiation, agreement building and interest management.",
      ],
    },
    research: [
      { title: "Behavioral sciences and psychology", items: [
        "Behavioral psychology and social psychology.", "Perception and interpretation of reality.",
        "Formation of judgments and evaluations.", "Influence of context on behavior.",
        "Identity, self-concept and personal representation.", "Attention, relevance and salience.", "Cognitive biases."] },
      { title: "Behavioral economics and decision-making", items: [
        "Behavioral economics and decision processes.", "Heuristics and biases.", "Comparison and relative valuation.",
        "Contextual judgments.", "Evaluation of alternatives and standards.", "Opportunities and expectations."] },
      { title: "Neuroscience and cognitive science", items: [
        "Behavior-related neuroscience.", "Information processing and mental models.",
        "Attention and information selection.", "Uncertainty and prediction.", "Cognitive mechanisms."] },
      { title: "Interpersonal relationships and social dynamics", items: [
        "Social comparison and interpersonal value.", "Reference groups and standards.",
        "Perception and evaluation of other people.", "Group dynamics and trust.", "Relational identity and bonds."] },
      { title: "Negotiation, persuasion and influence", items: [
        "Theory and practice of negotiation.", "Psychology of negotiation.", "Persuasion and influence.",
        "Strategic communication.", "Framing and context.", "Interests, conflicts and agreements.", "Interaction and decision-making."] },
      { title: "Adaptive systems and digital infrastructures", items: [
        "Adaptive infrastructures.", "Selection and personalization.", "Recommender systems.",
        "User and observer modeling.", "Reference contexts.", "Algorithmic selection and differential exposure.",
        "Feedback loops.", "Relationship between information selection and human perception/evaluation."] },
    ],
    lines: [
      "Social comparison and standard selection.", "Range- and frequency-based contextual judgment.",
      "Consideration-set formation.", "Personalization of social-comparison opportunities.",
      "Feedback loops in adaptive systems.", "Adaptive configuration of the reference context.",
      "Lines linked to the conceptual framework of Modeled Observer Bias (SOM).",
    ],
    models: {
      intro: "The integration of engineering, cognitive science, social psychology, behavioral economics, neuroscience and negotiation led to the development of original conceptual frameworks.",
      items: [
        "Interpersonal Relativity: first formulation of the approach.",
        "Interpersonal Engineering: conceptual architecture that integrates and organizes the interdisciplinary developments.",
        "Phase 0 — Relational intelligence.",
      ],
      phasesLabel: "16-phase architecture:",
      phases: ["Relativity", "Sources of comparison", "Differentiation", "Attention", "Salience", "Causal focus", "Mental model",
        "Uncertainty", "Identity mapping", "Labels", "Authorship", "Commitments", "Spiral", "Confirmation", "Structural vision", "Extinction"],
      domains: "Domains of conceptual application: interpersonal and group relationships, negotiation, sales and interpersonal attraction dynamics.",
    },
    output: {
      interpersonal: "Interpersonal Engineering (Ingeniería Interpersonal) — book and foundational conceptual framework.",
      som: "Theoretical working paper, version 3.0 (2026). Theoretical work, with no original empirical data and not peer reviewed.",
      book: "Book in Spanish (2026).",
      zenodo: "Zenodo record",
      somNote: "",
    },
    siteLabel: "Publications website",
    knowsAbout: ["Behavioral sciences", "Social psychology", "Behavioral economics", "Neuroscience", "Cognitive science",
      "Negotiation", "Interpersonal relationships", "Adaptive systems", "Adaptive digital infrastructures"],
  },
};
