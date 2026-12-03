export interface ModuleTopicGroup {
  title: string;
  items: string[];
}

export interface CourseModule {
  id: number;
  roman: string;
  title: string;
  purpose: string;
  topics: ModuleTopicGroup[];
  activity: string;
  goal: string;
  safetyNote?: string;
}

export interface MethodologyStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_INFO = {
  brandName: 'Almas en Gratitud',
  instructorName: 'Felipe Trujillo',
  courseTitle: 'MAGIA I',
  courseSubtitle: 'Fundamentos de la Práctica Mágica',
  courseTagline: 'El despertar de la práctica mágica',
  whatsappUrl: 'https://wa.me/573184796097',
  whatsappDisplay: '+57 318 479 6097',
  breBKey: '@almasengratitud',
  wompiConnected: false,
} as const;

export const SCHEDULE_INFO = {
  expectedDate: '23 de noviembre de 2026',
  expectedTime: '7:30 p. m.',
  timeConfirmed: false,
  timeStatusLabel: 'Horario pendiente de confirmación',
  level: 'Principiante',
  modality: 'Online en vivo',
  platform: 'Zoom',
  totalModules: 8,
  durationSummary: '8 semanas (2 meses aprox.)',
  cadence: '1 sesión por semana',
  sessionLength: '1 h 30 min a 2 h por clase',
} as const;

export const PRICING_INFO = {
  currency: 'COP',
  sessionPrice: 44000,
  totalSessions: 8,
  isTentative: true,
} as const;

export function calculateFullProgramPrice(
  sessionPrice: number = PRICING_INFO.sessionPrice,
  totalSessions: number = PRICING_INFO.totalSessions
): number {
  return sessionPrice * totalSessions;
}

export function formatCOP(amount: number): string {
  const formatted = new Intl.NumberFormat('es-CO', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `$${formatted} COP`;
}

export const COURSE_OVERVIEW = {
  lead: 'Inicia tu camino en el conocimiento esotérico y descubre los fundamentos de la práctica mágica.',
  description:
    'MAGIA I es una formación introductoria de ocho módulos diseñada para personas interesadas en conocer los principios fundamentales de la magia, comprender el lenguaje de los símbolos, explorar prácticas de protección y adquirir herramientas de limpieza y transformación personal.',
  secondaryDescription:
    'El curso combina conocimientos teóricos, interpretación simbólica, ejercicios de autoconocimiento, experiencias prácticas guiadas y prácticas para el desarrollo de la intuición con el Tarot. Su eje central es una práctica consciente, responsable y fundamentada en la intención, el discernimiento y la autonomía personal.',
  generalObjective:
    'Proporcionar los fundamentos teóricos y prácticos para iniciarse en el conocimiento de la magia y las tradiciones esotéricas, desarrollando una relación consciente con el mundo espiritual, fortaleciendo la autonomía personal y adquiriendo recursos simbólicos para la protección, la limpieza y la transformación interior.',
  practitionerMission:
    'La misión de quien inicia este camino consiste en conocerse, reconocer sus estados internos y su sombra, comprender el lenguaje de los símbolos y aprender a utilizar las prácticas mágicas desde la responsabilidad, el respeto y el bien de todos los seres sintientes.',
  audience:
    'Dirigido a personas interesadas en el esoterismo, la magia, el conocimiento espiritual, el simbolismo y el autoconocimiento que desean comenzar un recorrido formativo desde los fundamentos.',
} as const;

export const INSTRUCTOR_BIO = {
  name: 'Felipe Trujillo',
  role: 'Docente facilitador · Almas en Gratitud',
  headline: 'Puente vivo entre el rigor del pensamiento filosófico y la profundidad de las ciencias sagradas.',
  paragraphs: [
    'Teólogo, Magíster en Filosofía Contemporánea con Estudios Doctorales en Filosofía (con investigación doctoral centrada en la muerte y los muertos según Carl Jung). Es docente, investigador y ponente internacional en temas de salud mental, fenomenología, meditación y espiritualidad aplicada a la terapia.',
    'Desde niño manifiesta la facultad de la mediumnidad y camina en afinidad con el espiritismo Kardeciano. Como tarotista evolutivo, constelador familiar y practicante formado en las artes mágicas junto a grandes maestros, dedica su labor a despertar en cada persona la certeza de su propio poder espiritual.',
    'Integra de manera única la magia chamánica, la Cábala, el culto a los ancestros, la filosofía ritual y la terapéutica junguiana para ofrecer una formación transformadora y con profundo sustento.',
  ],
  highlights: [
    'Teólogo y Magíster en Filosofía Contemporánea',
    'Estudios Doctorales en Filosofía (investigación en C. G. Jung)',
    'Tarotista evolutivo y constelador familiar',
    'Magia chamánica, Cábala, filosofía ritual y espiritualidad aplicada',
  ],
} as const;

export const LEARNING_GOALS: string[] = [
  'Comprender los fundamentos históricos, filosóficos y simbólicos de la práctica mágica.',
  'Identificar las principales corrientes y clasificaciones de la magia presentadas en el curso.',
  'Reconocer los elementos, símbolos y herramientas utilizados en las prácticas esotéricas.',
  'Comprender los principios de protección y defensa psíquica desde una perspectiva espiritual y simbólica.',
  'Identificar los conceptos de apertura de caminos, intención, correspondencia y transformación.',
  'Reconocer el significado del despojo como proceso simbólico de liberación y renovación.',
  'Comprender las larvas energéticas y los egregores dentro del imaginario esotérico.',
  'Identificar diferentes tipos de lazos energéticos y reflexionar sobre vínculos emocionales y familiares.',
  'Desarrollar discernimiento frente a los supuestos trabajos de entierro y sus interpretaciones.',
  'Diseñar una práctica personal diaria de integración que reúna los aprendizajes del curso.',
];

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 1,
    roman: 'Módulo I',
    title: 'Fundamentos de la Práctica Mágica',
    purpose:
      'Comprender qué es la magia, cuáles son sus fundamentos y qué principios orientan su práctica.',
    topics: [
      {
        title: '1. Introducción al conocimiento mágico',
        items: [
          'Concepto de magia y esoterismo.',
          'Origen y significado de la palabra magia.',
          'Conocimiento esotérico y exotérico.',
          'La magia como sistema de conocimiento simbólico y espiritual.',
        ],
      },
      {
        title: '2. Principios fundamentales',
        items: [
          'Mentalismo, correspondencia y causalidad.',
          'Polaridad y vibración.',
          'Principio de serialidad y sincronicidad.',
        ],
      },
      {
        title: '3. Tipos y clasificaciones de la magia',
        items: [
          'Magia mental, ceremonial y contramagia.',
          'Magia blanca, roja, verde, marrón y negra.',
          'Magia simpática, mimética, natural y talismánica.',
        ],
      },
      {
        title: '4. El universo simbólico',
        items: [
          'Los cuatro elementos: tierra, agua, fuego y aire.',
          'Planos físico, etérico, astral y mental.',
          'Correspondencias, puntos cardinales y significado del altar.',
          'Herramientas del practicante: péndulo, velas, cristales, símbolos y el Abuelo Tabaco.',
        ],
      },
      {
        title: '5. El practicante y la ética mágica',
        items: [
          'Diferencias entre mago y brujo.',
          'La intención como fundamento, libre albedrío y consentimiento.',
          'Responsabilidad espiritual y autonomía del practicante.',
        ],
      },
    ],
    activity:
      'Diseño conceptual de un altar personal, identificando el significado de cada elemento y su correspondencia simbólica.',
    goal: 'Que el estudiante conozca el lenguaje básico de la magia y comprenda los principios que orientan su práctica.',
  },
  {
    id: 2,
    roman: 'Módulo II',
    title: 'Defensa',
    purpose:
      'Comprender los fundamentos de la defensa psíquica y conocer prácticas simbólicas de protección, fortalecimiento personal y autocuidado espiritual.',
    topics: [
      {
        title: '1. Introducción a la defensa psíquica',
        items: [
          '¿Qué es la defensa psíquica? Protección personal y espiritual.',
          'Influencias externas desde la perspectiva esotérica.',
          'Intención, enfoque mental y estado emocional del practicante.',
        ],
      },
      {
        title: '2. Conceptos de protección',
        items: [
          'Escudos energéticos, campo áurico y firma astral.',
          'Egregores y simbolismos protectores.',
          'Los cuatro elementos como representaciones de protección.',
        ],
      },
      {
        title: '3. Fundamentos de la contramagia',
        items: [
          'Concepto y diferencias entre magia y contramagia.',
          'Identificación y neutralización simbólica de influencias.',
          'Protección y recuperación de la autonomía.',
        ],
      },
      {
        title: '4. Herramientas de protección',
        items: [
          'El altar protector y simbología de los colores.',
          'Amuletos, talismanes, oraciones y declaraciones de intención.',
          'Meditación y visualización protectora.',
        ],
      },
      {
        title: '5. Ética de la defensa',
        items: [
          'Protección sin venganza y respeto por la voluntad de otras personas.',
          'Diferencia entre protección y manipulación.',
          'Reconocimiento de situaciones reales de riesgo y búsqueda de ayuda adecuada.',
        ],
      },
    ],
    activity:
      'Elaboración de un símbolo personal de protección, construcción de una declaración de intención y creación de un ritual de destierro y protección diario.',
    goal: 'Que el estudiante comprenda los principios de la defensa y pueda desarrollar una práctica simbólica de protección personal.',
  },
  {
    id: 3,
    roman: 'Módulo III',
    title: 'Apertura de Caminos',
    purpose:
      'Comprender la apertura de caminos como una práctica de transformación, claridad de intención y disposición para generar nuevas posibilidades.',
    topics: [
      {
        title: '1. ¿Qué significa abrir caminos?',
        items: [
          'Concepto de caminos abiertos y cerrados.',
          'Estancamiento personal y bloqueos simbólicos.',
          'Intención, voluntad y correspondencia entre pensamiento, emoción y acción.',
        ],
      },
      {
        title: '2. Identificación de bloqueos',
        items: [
          'Miedos, creencias limitantes y dependencias emocionales.',
          'Patrones repetitivos, lealtades y compromisos internos.',
          'Desorden en los objetivos personales.',
        ],
      },
      {
        title: '3. Fundamentos de la apertura',
        items: [
          'La autoridad interna y el poder de la decisión.',
          'Coherencia entre intención y acción.',
          'La gratitud como disposición interior y relación entre propósito y abundancia.',
        ],
      },
      {
        title: '4. Herramientas simbólicas',
        items: [
          'Correspondencia de los cuatro elementos.',
          'Simbología de las velas y los colores.',
          'Palabras de poder, afirmaciones conscientes, altar de apertura, oración y meditación.',
        ],
      },
      {
        title: '5. Sostenimiento de los caminos',
        items: [
          'Disciplina y constancia.',
          'Reconocimiento de oportunidades, acción consciente e independencia espiritual.',
        ],
      },
    ],
    activity:
      'Mapa personal de caminos: identificación de un objetivo, reconocimiento de obstáculos y elaboración del ritual de abrecaminos.',
    goal: 'Que el estudiante aprenda a formular intenciones claras y a acompañarlas con decisiones concretas.',
  },
  {
    id: 4,
    roman: 'Módulo IV',
    title: 'Despojo',
    purpose:
      'Conocer los fundamentos del despojo ritual y comprender su significado como proceso simbólico de purificación, liberación y renovación.',
    topics: [
      {
        title: '1. ¿Qué es un despojo?',
        items: [
          'Concepto de despojo ritual, limpieza y purificación.',
          'La simbología de mudar la piel.',
          'El despojo como transformación personal.',
        ],
      },
      {
        title: '2. Tipos de cargas',
        items: [
          'Cargas emocionales y cargas heredadas.',
          'Cargas ambientales y cargas colectivas.',
          'Cargas espirituales dentro de las creencias esotéricas.',
        ],
      },
      {
        title: '3. Los elementos del despojo',
        items: [
          'Agua (renovación), tierra (estabilidad), aire (movimiento) y fuego (transformación).',
          'Hierbas y plantas: correspondencias tradicionales.',
          'Sal (purificación), sonido y palabra (expresión de intención).',
        ],
      },
      {
        title: '4. Preparación del espacio',
        items: [
          'El espacio sagrado y el altar de purificación.',
          'La intención, preparación mental y emocional del practicante.',
          'Apertura y cierre simbólico de una práctica.',
        ],
      },
      {
        title: '5. Integración del despojo',
        items: [
          'Reconocimiento de emociones y escritura reflexiva.',
          'Liberación simbólica, gratitud y cierre de ciclos.',
        ],
      },
    ],
    activity:
      'Ejercicio guiado de escritura, liberación simbólica y ritual de despojo.',
    goal: 'Que el estudiante comprenda el despojo y pueda desarrollar una práctica de reflexión y renovación personal.',
  },
  {
    id: 5,
    roman: 'Módulo V',
    title: 'Larvas Energéticas',
    purpose:
      'Conocer el concepto de larvas energéticas y explorar su relación simbólica con los pensamientos repetitivos, las emociones persistentes y los patrones de comportamiento.',
    topics: [
      {
        title: '1. Introducción a las larvas energéticas',
        items: [
          '¿Qué son las larvas astrales según el esoterismo?',
          'Diferencias entre larvas astrales y egregores.',
          'Energía estancada y simbolismo de las formas parasitarias.',
        ],
      },
      {
        title: '2. El mundo de las energías sutiles',
        items: [
          'Planos astrales dentro de la tradición esotérica.',
          'Cuerpos sutiles, campo energético y aura.',
          'Correspondencia entre emociones y simbolismos energéticos.',
        ],
      },
      {
        title: '3. Formación de cargas simbólicas',
        items: [
          'Pensamientos repetitivos y emociones no elaboradas.',
          'Miedo, resentimiento, culpa y hábitos que generan desgaste.',
          'Influencia del entorno y de las relaciones.',
        ],
      },
      {
        title: '4. Reconocimiento y discernimiento',
        items: [
          'Identificación de patrones personales.',
          'Diferencias entre una experiencia emocional y una interpretación espiritual.',
          'El miedo, la sugestión y la interpretación simbólica sin generar dependencia.',
        ],
      },
      {
        title: '5. Liberación y recuperación personal',
        items: [
          'Atención consciente, meditación y reconocimiento emocional.',
          'Prácticas de autocuidado y cierre simbólico de ciclos.',
        ],
      },
    ],
    activity:
      'Mapa de pensamientos y emociones recurrentes, acompañado de un ejercicio de atención consciente y ritual para eliminar larvas energéticas.',
    goal: 'Que el estudiante conozca este concepto esotérico y desarrolle herramientas para reconocer y transformar patrones que afectan su bienestar y el de otros.',
  },
  {
    id: 6,
    roman: 'Módulo VI',
    title: 'Lazos Energéticos',
    purpose:
      'Comprender los diferentes tipos de vínculos energéticos descritos por las tradiciones espirituales y reconocer su relación con las experiencias afectivas, familiares y emocionales.',
    topics: [
      {
        title: '1. ¿Qué son los lazos energéticos?',
        items: [
          'Concepto de vínculo energético y conexiones emocionales.',
          'La atención, el vínculo y el simbolismo de los cordones energéticos.',
        ],
      },
      {
        title: '2. Clasificación de los lazos',
        items: [
          'Lazos emocionales, familiares y kármicos.',
          'Lazos de pareja, vínculos y dependencias.',
        ],
      },
      {
        title: '3. Cómo se construyen los vínculos',
        items: [
          'Experiencias compartidas, amor y apego.',
          'Miedo, resentimiento, promesas, compromisos y patrones familiares.',
        ],
      },
      {
        title: '4. Reconocimiento de los lazos',
        items: [
          'Identificación de relaciones desequilibradas y dependencia emocional.',
          'Patrones repetitivos, límites personales, autonomía y autenticidad.',
        ],
      },
      {
        title: '5. Liberación simbólica de los vínculos',
        items: [
          'Perdón, desapego consciente y reconocimiento de la historia personal.',
          'Ejercicios simbólicos de separación, recuperación de la autonomía, gratitud y cierre.',
        ],
      },
    ],
    activity:
      'Elaboración de un mapa de vínculos significativos y ejercicio simbólico de reconocimiento y liberación ritualística de los lazos energéticos negativos.',
    goal: 'Que el estudiante identifique los diferentes tipos de lazos y comprenda cómo trabajar simbólicamente en la recuperación de su autonomía emocional y espiritual.',
  },
  {
    id: 7,
    roman: 'Módulo VII',
    title: 'Desentierros',
    purpose:
      'Estudiar el concepto de desentierro dentro de determinadas prácticas esotéricas, comprender sus símbolos y desarrollar criterios de observación, interpretación y discernimiento.',
    topics: [
      {
        title: '1. Introducción a los desentierros',
        items: [
          '¿Qué se entiende por un entierro en el esoterismo?',
          'Contexto cultural y simbólico.',
          'Diferencia entre entierro ritual y enterramiento ordinario; el simbolismo de lo oculto.',
        ],
      },
      {
        title: '2. Identificación y observación',
        items: [
          'Reconocimiento de signos, símbolos e interpretación de objetos.',
          'Fotografías, cuerdas, nudos, figuras y contexto del lugar.',
          'Diferencia entre observación e interpretación.',
        ],
      },
      {
        title: '3. Elementos y significados',
        items: [
          'Simbología de los objetos y representaciones rituales.',
          'Memoria, significado cultural e interpretación contextual.',
        ],
      },
      {
        title: '4. Discernimiento',
        items: [
          'Cómo evitar conclusiones precipitadas; el papel del miedo y la sugestión.',
          'Experiencias subjetivas vs. evidencia objetiva; respeto por los espacios y prácticas culturales.',
        ],
      },
      {
        title: '5. Desentierro como concepto simbólico',
        items: [
          'Recuperación de aquello que permanece oculto.',
          'Reconocimiento de asuntos pendientes, liberación de patrones, cierre y transformación.',
        ],
      },
    ],
    activity:
      'Análisis de un caso ilustrativo, diferenciando hechos observables, interpretaciones culturales e hipótesis personales.',
    goal: 'Que el estudiante conozca el lenguaje simbólico de los desentierros y desarrolle discernimiento para interpretar estos fenómenos sin caer en el miedo ni en afirmaciones infundadas.',
    safetyNote:
      'Criterio de seguridad: El módulo será académico y simbólico. No incluirá excavaciones, manipulación de restos humanos, intervención en cementerios ni manipulación de objetos sospechosos. Ante un hallazgo real, corresponde mantener distancia y comunicarlo.',
  },
  {
    id: 8,
    roman: 'Módulo VIII',
    title: 'Integración Final',
    purpose:
      'Integrar los conocimientos adquiridos durante el curso y desarrollar una comprensión personal de los fundamentos de la práctica mágica.',
    topics: [
      {
        title: '1. Recorrido por los ocho módulos',
        items: [
          'Fundamentos de la magia, defensa y protección, apertura de caminos y despojo.',
          'Larvas energéticas, lazos energéticos, desentierros e integración.',
        ],
      },
      {
        title: '2. Construcción de una práctica personal',
        items: [
          'Intención, preparación del espacio y simbolismo.',
          'Elementos, palabra, reflexión e integración.',
        ],
      },
      {
        title: '3. Ética y responsabilidad',
        items: [
          'Autonomía personal, respeto por el libre albedrío y consentimiento.',
          'Discernimiento y uso responsable del conocimiento.',
        ],
      },
      {
        title: '4. Cierre del proceso',
        items: [
          'Reflexión sobre los aprendizajes e integración de conocimientos.',
          'Elaboración de una declaración personal de principios.',
          'Proyección hacia MAGIA II: La Contramagia.',
        ],
      },
    ],
    activity:
      'Diseño de un ritual que reúna los conocimientos adquiridos durante el curso, acompañada de una explicación de sus elementos, objetivos y significado.',
    goal: 'Que el estudiante finalice su formación introductoria con una comprensión integral de los fundamentos de la práctica mágica y una propuesta personal de trabajo consciente.',
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: '01',
    title: 'Introducción conceptual',
    description:
      'Presentación de los conceptos, principios y fundamentos propios de cada módulo.',
  },
  {
    number: '02',
    title: 'Desarrollo de contenidos',
    description:
      'Explicación de las prácticas, herramientas, simbolismos y cosmovisiones relacionadas con el tema.',
  },
  {
    number: '03',
    title: 'Experiencia práctica',
    description:
      'Ejercicios de observación, meditación, escritura, interpretación simbólica y actividades en clase o fuera de ella.',
  },
  {
    number: '04',
    title: 'Cierre y preguntas',
    description:
      'Espacio en vivo para resolver inquietudes, compartir experiencias y consolidar los aprendizajes de la sesión.',
  },
];

export const STUDENT_RESOURCES: string[] = [
  'Presentación PDF de cada módulo.',
  'Glosario de términos esotéricos.',
  'Guía de los cuatro elementos y sus correspondencias.',
  'Guías de actividades de cada módulo.',
  'Grabaciones de las clases en Zoom, cuando se habilite su disponibilidad.',
  'Material de consulta complementario.',
  'Certificado de participación o finalización, sujeto al cumplimiento de los requisitos establecidos.',
];

export const ARCANO_PREVIEW = {
  title: 'Descubre tu arcano del 2027',
  subtitle: '22 espejos simbólicos para el autoconocimiento, la integración de la sombra y la evolución interior',
  description:
    'Explora esta experiencia gratuita e interactiva inspirada en la psicología analítica de C. G. Jung, la tradición simbólica del tarot y las correspondencias cabalísticas y herméticas.',
  disclaimer:
    'No pretende anticipar acontecimientos ni fijar un destino: propone el arcano como una imagen simbólica de reflexión para tu proceso de individuación.',
  status: 'Experiencia gratuita · Autoconocimiento simbólico',
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'conocimientos-previos',
    question: '¿Necesito experiencia previa para inscribirme en Magia I?',
    answer:
      'No. Magia I está diseñado en nivel principiante para personas interesadas en el esoterismo, el simbolismo, la filosofía ritual y el autoconocimiento que desean iniciar su recorrido formativo desde los fundamentos.',
  },
  {
    id: 'fecha-horario',
    question: '¿Cuándo inicia el curso y el horario ya es definitivo?',
    answer:
      'La fecha prevista de inicio es el 23 de noviembre de 2026 a las 7:30 p. m. Ten en cuenta que el horario está marcado como pendiente de confirmación antes del arranque de la cohorte.',
  },
  {
    id: 'modalidad-grabaciones',
    question: '¿Cómo funcionan las clases en vivo por Zoom y las grabaciones?',
    answer:
      'Es una formación online en vivo a través de Zoom, durante 8 semanas (una sesión semanal de 1 hora 30 min a 2 horas), con acompañamiento directo del instructor por Zoom y WhatsApp. Recibirás acceso a las grabaciones de las clases cuando se habilite su disponibilidad, además de las presentaciones en PDF y guías de actividades.',
  },
  {
    id: 'pagos-wompi-breb',
    question: '¿Cómo realizo el pago si Wompi todavía no está conectado?',
    answer:
      'Wompi será la pasarela de pago principal, pero en este momento aún no está conectada en la página. Como alternativa vigente puedes transferir por Bre-B a la llave @almasengratitud (valor tentativo de $44.000 COP por sesión o $352.000 COP por el programa completo de 8 sesiones) y enviar el comprobante por WhatsApp. Felipe verificará manualmente la transferencia antes de confirmar tu inscripción.',
  },
  {
    id: 'seguridad-desentierros',
    question: '¿El módulo de Desentierros implica prácticas presenciales o manipulación de objetos?',
    answer:
      'No. El Módulo VII es estrictamente académico y simbólico. No incluye excavaciones, intervención en cementerios, manipulación de restos humanos ni manipulación de objetos sospechosos.',
  },
  {
    id: 'certificado',
    question: '¿El curso entrega certificado al finalizar?',
    answer:
      'Sí. El estudiante recibirá un certificado de participación o finalización al concluir el proceso, sujeto al cumplimiento de los requisitos establecidos durante la formación.',
  },
];
