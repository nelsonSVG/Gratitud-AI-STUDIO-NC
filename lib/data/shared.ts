import {
  AlmasAllyPillar,
  AlmasService,
  MeditationKitProduct,
  SharedEvent,
  TastingModality,
  TrainingProgram,
} from '../types';
import { ASSETS } from '../links';

/**
 * Objeto único y centralizado del Meditation Kit.
 * La ficha (/productos/meditation-kit), la landing (/meditation-kit)
 * y su presentación contextual en Almas (/almas) leen este mismo objeto.
 */
export const MEDITATION_KIT: MeditationKitProduct = {
  id: 'meditation-kit',
  brandOwner: 'gratitud',
  name: 'Meditation Kit',
  subtitle: 'Un ritual cotidiano alrededor del café de especialidad y la presencia.',
  commercialStatus: 'Producto de Gratitud Coffee · Disponible por consulta',
  priceStatus: 'Precio por consulta',
  availabilityStatus: 'Disponibilidad por consulta',
  shippingStatus: 'Entrega y envío por coordinar',
  contents: [
    'Café de especialidad 250 g (selección Gratitud Coffee)',
    'Salvia blanca',
    'Tres piezas de palo santo',
    'Cuenco artesanal de cerámica',
    'Vial de granos',
    'Conos de incienso',
    'Guía de ritual con audio mediante código QR',
  ],
  usageSteps: [
    {
      title: '01. Preparar el espacio',
      detail:
        'Dispone el cuenco artesanal de cerámica junto al palo santo o el incienso para señalar un momento de pausa consciente antes de moler o infusionar.',
    },
    {
      title: '02. Despertar los sentidos',
      detail:
        'Observa el aroma en seco en el vial de granos mientras preparas tu café de 250 g con calma, sin prisa entre cada vertido.',
    },
    {
      title: '03. Escuchar y contemplar',
      detail:
        'Escanea el código QR de la guía impresa para acompañar tu taza con la meditación guiada en audio.',
    },
  ],
  faqs: [
    {
      question: '¿El Meditation Kit ya tiene precio o compra en línea habilitada?',
      answer:
        'El kit se ofrece por consulta mientras confirmamos precio, disponibilidad y empaque comercial. Escríbenos por WhatsApp y te compartimos la información vigente.',
    },
    {
      question: '¿Qué marca comercializa el Meditation Kit?',
      answer:
        'Es un producto comercial de Gratitud Coffee. También se presenta como recomendación en Almas en Gratitud, enlazando directamente a Gratitud Coffee para su consulta.',
    },
    {
      question: '¿Cómo puedo solicitar información o cotización?',
      answer:
        'A través del botón "Consultar el kit", que abre conversación directa por WhatsApp con el equipo.',
    },
  ],
  ctaLabel: 'Consultar el kit',
  whatsappContext: 'Hola, quiero consultar sobre el Meditation Kit de Gratitud Coffee.',
};

export const TASTING_MODALITIES: TastingModality[] = [
  {
    id: 'personal',
    title: 'Personal',
    audience: 'Para quienes desean profundizar en perfiles sensoriales',
    description:
      'Exploración guiada de varietales y fermentaciones experimentales, aprendiendo a distinguir fragancia, acidez, dulzor y cuerpo.',
    suggestedFormat: 'Sesión individual o en pareja · Modalidad y duración por confirmar',
  },
  {
    id: 'regalo',
    title: 'Regalo',
    audience: 'Para obsequiar una experiencia de encuentro',
    description:
      'Una invitación física o coordinada para regalar tiempo de pausa y cata guiada alrededor del café colombiano.',
    suggestedFormat: 'Bono de experiencia · Condiciones por confirmar',
  },
  {
    id: 'familia',
    title: 'Familia',
    audience: 'Grupos cercanos en mesa compartida',
    description:
      'Encuentro cercano diseñado para conversar, probar distintos métodos y compartir sabores en un ambiente tranquilo.',
    suggestedFormat: 'Grupo familiar pequeño · Aforo por confirmar',
  },
  {
    id: 'empresa',
    title: 'Empresa',
    audience: 'Equipos, clientes y venta institucional',
    description:
      'Catas privadas y asesoría para oficinas o eventos corporativos interesados en cafés de especialidad o pedidos institucionales.',
    suggestedFormat: 'Cotización a medida según número de participantes',
  },
];

export const ALMAS_SERVICES: AlmasService[] = [
  {
    id: 'sanaciones-energeticas',
    name: 'Sanaciones energéticas',
    shortDescription:
      'Acompañamiento orientado a equilibrar y armonizar el estado energético personal en un espacio sereno de escucha y presencia.',
    modalityNote: 'Presencial o a distancia (sujeto a coordinación)',
    priceStatus: 'Valor por confirmar al consultar',
    durationStatus: 'Duración por confirmar',
    whatsappContext: 'Hola Felipe, quisiera consultar sobre una sesión de Sanaciones energéticas en Almas en Gratitud.',
    featuredIn2027Cycle: true,
    motifId: 'lotus',
  },
  {
    id: 'limpiezas-energeticas',
    name: 'Limpiezas energéticas personales, familiares, del hogar y lugar de trabajo',
    shortDescription:
      'Procesos simbólicos y energéticos para acompañar transiciones en personas, dinámicas familiares y espacios habitados o laborales.',
    modalityNote: 'Personal, familiar, hogar o lugar de trabajo',
    priceStatus: 'Valor por confirmar al consultar',
    durationStatus: 'Duración por confirmar',
    whatsappContext:
      'Hola Felipe, quisiera consultar sobre Limpiezas energéticas (personal, familiar, hogar o trabajo) en Almas en Gratitud.',
    featuredIn2027Cycle: true,
    motifId: 'sun',
  },
  {
    id: 'tarot-terapeutico-evolutivo',
    name: 'Tarot terapéutico y evolutivo',
    shortDescription:
      'Lectura simbólica y filosófica del tarot como espejo de autoconocimiento, toma de decisiones y cuidado personal.',
    modalityNote: 'Sesión individual personalizada',
    priceStatus: 'Valor por confirmar al consultar',
    durationStatus: 'Duración por confirmar',
    whatsappContext: 'Hola Felipe, me gustaría consultar por una lectura de Tarot terapéutico y evolutivo.',
    featuredIn2027Cycle: true,
    motifId: 'tarot',
  },
  {
    id: 'constelaciones-familiares',
    name: 'Constelaciones familiares',
    shortDescription:
      'Exploración de vínculos, pertenencia e historias familiares para mirar con claridad los lugares que ocupamos en el sistema.',
    modalityNote: 'Acompañamiento individual o encuentros programados',
    priceStatus: 'Valor por confirmar al consultar',
    durationStatus: 'Duración por confirmar',
    whatsappContext: 'Hola Felipe, quiero consultar sobre Constelaciones familiares en Almas en Gratitud.',
    motifId: 'constellation',
  },
  {
    id: 'constelaciones-tarologicas',
    name: 'Constelaciones tarológicas',
    shortDescription:
      'Integración entre el lenguaje arquetípico del tarot y la mirada sistémica para iluminar dinámicas vinculares.',
    modalityNote: 'Sesión individual',
    priceStatus: 'Valor por confirmar al consultar',
    durationStatus: 'Duración por confirmar',
    whatsappContext: 'Hola Felipe, quisiera consultar sobre Constelaciones tarológicas.',
    motifId: 'sacred-circle',
  },
  {
    id: 'trabajos-energeticos-espirituales',
    name: 'Trabajos energéticos y espirituales',
    shortDescription:
      'Acompañamientos profundos ajustados a cada proceso vital para sostener la claridad, la intención y el propósito.',
    modalityNote: 'Previa conversación de contexto',
    priceStatus: 'Valor por confirmar al consultar',
    durationStatus: 'Duración por confirmar',
    whatsappContext: 'Hola Felipe, quiero consultar sobre Trabajos energéticos y espirituales.',
    motifId: 'moon',
  },
  {
    id: 'liberaciones-energetico-somaticas',
    name: 'Liberaciones energético-somáticas',
    shortDescription:
      'Acompañamiento consciente para soltar cargas acumuladas desde la escucha corporal, la respiración y la presencia.',
    modalityNote: 'Presencial o según valoración previa',
    priceStatus: 'Valor por confirmar al consultar',
    durationStatus: 'Duración por confirmar',
    whatsappContext: 'Hola Felipe, quisiera consultar sobre Liberaciones energético-somáticas.',
    featuredIn2027Cycle: true,
    motifId: 'spiral',
  },
];

export const MAGIA_I_TRAINING: TrainingProgram = {
  id: 'magia-i',
  brandOwner: 'almas',
  title: 'Magia I',
  subtitle: 'Fundamentos de la práctica mágica · Curso introductorio de ocho módulos',
  modulesCount: 8,
  format: '8 módulos · En vivo por Zoom',
  nextDateStatus: 'Próxima fecha pendiente de confirmar',
  destinationStatus: 'Destino y página definitiva de inscripción pendientes',
  summary:
    'Ocho encuentros en vivo para comprender los símbolos, las correspondencias, la higiene energética y el sentido filosófico de la práctica ritual sin dogmas. Pertenece exclusivamente a Almas en Gratitud.',
  modulesOverview: [
    'Módulo I · Fundamentos de la Práctica Mágica',
    'Módulo II · Defensa',
    'Módulo III · Apertura de Caminos',
    'Módulo IV · Despojo',
    'Módulo V · Larvas Energéticas',
    'Módulo VI · Lazos Energéticos',
    'Módulo VII · Desentierros',
    'Módulo VIII · Integración Final',
  ],
  moduleDetails: [
    {
      number: 'Módulo I',
      title: 'Fundamentos de la Práctica Mágica',
      summary: 'Comprender qué es la práctica mágica, cuáles son sus principios, símbolos y correspondencias para desarrollar criterio propio.',
      focus: 'Bases simbólicas y lectura de correspondencias',
    },
    {
      number: 'Módulo II',
      title: 'Defensa',
      summary: 'Fundamentos de la protección energética y prácticas simbólicas de resguardo, fortalecimiento personal y autocuidado cotidiano.',
      focus: 'Límites energéticos y autocuidado',
    },
    {
      number: 'Módulo III',
      title: 'Apertura de Caminos',
      summary: 'La apertura de caminos entendida como práctica de transformación, claridad de intención y disposición interior para nuevas etapas.',
      focus: 'Intención consciente y movimiento vital',
    },
    {
      number: 'Módulo IV',
      title: 'Despojo',
      summary: 'Sentido ritual del despojo como proceso simbólico de purificación, liberación de cargas y renovación del entorno personal.',
      focus: 'Purificación simbólica y renovación',
    },
    {
      number: 'Módulo V',
      title: 'Larvas Energéticas',
      summary: 'Cómo identificar cargas densas y comprender su relación con pensamientos repetitivos, desgaste emocional y hábitos cotidianos.',
      focus: 'Discernimiento e higiene sutil',
    },
    {
      number: 'Módulo VI',
      title: 'Lazos Energéticos',
      summary: 'Tipos de vínculos energéticos descritos en las tradiciones espirituales y su relación con la historia afectiva, familiar y relacional.',
      focus: 'Lectura vincular y cierre respetuoso',
    },
    {
      number: 'Módulo VII',
      title: 'Desentierros',
      summary: 'Estudio reflexivo del desentierro en distintas tradiciones y criterios éticos de observación, interpretación y discernimiento.',
      focus: 'Criterio simbólico y estudio tradicional',
    },
    {
      number: 'Módulo VIII',
      title: 'Integración Final',
      summary: 'Síntesis práctica de los siete módulos previos para articular una rutina personal coherente, ética y aplicable a la vida diaria.',
      focus: 'Síntesis personal y cierre de ciclo',
    },
  ],
  classMoments: [
    {
      step: '01',
      title: 'Introducción conceptual',
      detail: 'Presentación filosófica e histórica de los conceptos, símbolos y tradiciones de cada módulo.',
    },
    {
      step: '02',
      title: 'Desarrollo de contenidos',
      detail: 'Explicación detallada de herramientas, correspondencias simbólicas y criterios de discernimiento.',
    },
    {
      step: '03',
      title: 'Experiencia práctica',
      detail: 'Ejercicios de observación, meditación, escritura e interpretación simbólica acompañados en clase.',
    },
    {
      step: '04',
      title: 'Cierre y preguntas',
      detail: 'Espacio en vivo para dialogar inquietudes reales y aterrizar lo aprendido en la cotidianidad.',
    },
  ],
  courseFaqs: [
    {
      question: '¿Necesito experiencia previa para cursar Magia I?',
      answer:
        'No. Está diseñado como recorrido introductorio para personas interesadas en el simbolismo, la filosofía ritual y el autoconocimiento desde los fundamentos.',
    },
    {
      question: '¿Cuándo inicia la próxima edición y dónde me inscribo?',
      answer:
        'La próxima fecha y el destino definitivo de inscripción están pendientes de confirmar. Por ahora puedes consultar directamente por WhatsApp para recibir aviso.',
    },
    {
      question: '¿Cómo se desarrollan las sesiones?',
      answer:
        'Son ocho módulos en vivo a través de Zoom, con acompañamiento cercano de Felipe Trujillo y estructura teórico-práctica.',
    },
  ],
  ctaLabel: 'Consultar formación Magia I',
  whatsappContext: 'Hola Felipe, quisiera recibir información sobre la próxima edición de Magia I (8 módulos por Zoom).',
};

export const SHARED_EVENTS: SharedEvent[] = [
  {
    id: 'ritual-solsticio-invierno',
    title: 'Ritual del Solsticio de Invierno',
    subtitle: 'Renovación de la energía',
    organizerBrand: 'almas',
    organizerLabel: 'Almas en Gratitud',
    venueLabel: 'Por confirmar (referencia en estudio: espacio Gratitud Coffee, Modelia, Bogotá)',
    venueStatus: 'por_confirmar',
    dateTimeLabel: 'Lunes 21 de diciembre · 7:30 p. m.',
    dateShortDay: '21',
    dateShortMonth: 'DIC',
    imagePath: ASSETS.photos.espacioInterior,
    yearStatus: 'Año, lugar exacto y condiciones finales pendientes de confirmar',
    priceLabel: 'Precio anunciado: $25.000 por persona (incluye una bebida)',
    capacityLabel: 'Capacidad anunciada: 12 personas',
    conditionsNote:
      'Información basada en pieza gráfica de referencia. Año, sede y condiciones definitivas por confirmar antes de inscripción.',
    status: 'por_confirmar',
    ctaLabel: 'Consultar el evento',
    whatsappContext:
      'Hola, quiero consultar por el Ritual del Solsticio de Invierno (Renovación de la energía) organizado por Almas en Gratitud.',
    description:
      'Un encuentro para la integración de polaridades, armonización de la energía y apertura a un nuevo ciclo desde la presencia.',
  },
  {
    id: 'experiencia-arcano-2027',
    title: 'Renueva tu energía para este 2027',
    subtitle: 'Sesiones de cierre y apertura de ciclo',
    organizerBrand: 'almas',
    organizerLabel: 'Almas en Gratitud (Felipe Trujillo)',
    venueLabel: 'Presencial (por confirmar) o en línea',
    venueStatus: 'por_confirmar',
    dateTimeLabel: 'Agenda abierta a consulta',
    dateShortDay: '2027',
    dateShortMonth: 'CICLO',
    imagePath: ASSETS.generated.almasSesionesEspiritual,
    yearStatus: 'Ciclo 2027 · Horarios sujetos a coordinación directa',
    priceLabel: 'Valor por confirmar según tipo de sesión',
    capacityLabel: 'Sesiones individuales',
    conditionsNote:
      'Incluye orientación en limpiezas energéticas, lectura de tarot personalizada con consejos para 2027, sanaciones y liberaciones energético-somáticas.',
    status: 'por_confirmar',
    ctaLabel: 'Consultar experiencia 2027',
    whatsappContext: 'Hola Felipe, quiero consultar por la experiencia Renueva tu energía para este 2027.',
    description:
      'Suelta lo que pesa, equilibra tu energía y abre el camino a un año pleno y en armonía.',
  },
  {
    id: 'ancestral-brews-experience',
    title: 'Ancestral Brews Experience',
    subtitle: 'Propuesta en exploración conceptual',
    organizerBrand: 'gratitud',
    organizerLabel: 'Por definir (Gratitud Coffee / Almas en Gratitud)',
    venueLabel: 'Por confirmar',
    venueStatus: 'por_confirmar',
    dateTimeLabel: 'Próximamente',
    dateShortDay: 'PRÓX',
    dateShortMonth: 'EVENTO',
    imagePath: ASSETS.generated.gratitudOrigenCerezas,
    yearStatus: 'Propuesta todavía no disponible al público',
    priceLabel: 'No disponible',
    capacityLabel: 'No disponible',
    conditionsNote: 'No activa. Sin ingredientes confirmados, reserva ni venta.',
    status: 'proximamente',
    ctaLabel: 'Próximamente',
    whatsappContext: 'Hola, quisiera estar al tanto cuando esté disponible Ancestral Brews Experience.',
    description:
      'Propuesta futura en etapa de diseño. Aún no cuenta con fecha, ingredientes definidos ni reservas habilitadas.',
  },
];

export const ALMAS_ALIADAS_PILLARS: AlmasAllyPillar[] = [
  {
    id: 'terapeutas-y-guias',
    title: 'Terapeutas y facilitadores afines',
    discipline: 'Acompañamiento holístico',
    description:
      'Practicantes que comparten una ética serena de escucha, respeto y cuidado no clínico para conversar e impulsar encuentros presenciales o virtuales.',
    statusLabel: 'Red abierta a postulación',
    whatsappContext:
      'Hola Felipe, soy terapeuta o facilitador(a) y me gustaría conversar para sumar mi práctica a Almas Aliadas.',
  },
  {
    id: 'oficios-rituales-y-ceramica',
    title: 'Oficios artesanales y objetos de altar',
    discipline: 'Cerámica, sahumerios y botánica',
    description:
      'Creadores de cuencos, piezas de cerámica, salvia, resinas y herramientas hechas con intención que dialogan con el Meditation Kit y el espacio en Modelia.',
    statusLabel: 'Curaduría compartida',
    whatsappContext:
      'Hola Felipe, elaboro piezas artesanales o botánicas y quiero presentar una propuesta para Almas Aliadas.',
  },
  {
    id: 'circulos-y-talleres',
    title: 'Círculos, sonido y talleres temáticos',
    discipline: 'Meditación, sonido y filosofía',
    description:
      'Espacios de aprendizaje, baños de sonido, escritura contemplativa o charlas convocadas en la sala de experiencias de Gratitud Coffee en Modelia.',
    statusLabel: 'Programación por coordinar',
    whatsappContext:
      'Hola Felipe, quiero proponer un taller, charla o círculo dentro de la programación de Almas Aliadas.',
  },
  {
    id: 'saberes-ancestrales-y-cafe',
    title: 'Saberes ancestrales y cultura del café',
    discipline: 'Encuentro con Gratitud Coffee',
    description:
      'Iniciativas que enlazan el ritual cotidiano del café colombiano de especialidad con tradiciones de contemplación y comunidad consciente.',
    statusLabel: 'Vínculo entre ambas marcas',
    whatsappContext:
      'Hola Felipe, represento un proyecto afín al café consciente y la espiritualidad y quiero explorar una alianza con Almas Aliadas.',
  },
];

