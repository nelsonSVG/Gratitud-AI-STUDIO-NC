export interface ArcanoEntry {
  guideNumber: number;
  roman: string;
  name: string;
  rawTitle: string;
  subtitle: string;
  esencia: string;
  luminosa: string;
  sombra: string;
  integracion: string;
  preguntas: string;
  simbologia: string;
}

export const ARCANO_GUIDE_INTRO = {
  "heading": "Cómo utilizar esta guía",
  "paragraphs": [
    "Cuando alguien pregunta «¿Cuál es tu arcano del 2027?», la respuesta que ofrece esta guía no pretende anticipar acontecimientos, anunciar éxitos o desgracias ni fijar un destino. El arcano funciona como una imagen simbólica: una invitación a observar qué movimiento psíquico puede ser especialmente fértil para el proceso de individuación, es decir, para llegar a ser una persona más consciente, íntegra y auténtica.",
    "Desde una mirada junguiana, las imágenes arquetípicas pueden servir como puentes hacia contenidos inconscientes. Estas lecturas no son diagnósticos ni equivalen de manera literal a los conceptos de Jung. Proponen asociaciones para explorar la relación entre conciencia e inconsciente, persona y sombra, deseo y responsabilidad, separación e integración."
  ],
  "keyHeading": "Una clave para leer tu arcano",
  "keys": [
    "Observa qué emoción, recuerdo o resistencia despierta la imagen.",
    "Reconoce qué capacidad, recurso o posibilidad de conciencia representa.",
    "Pregunta qué aspecto negado, exagerado o poco reconocido podría estar pidiendo atención.",
    "No se trata de eliminar la sombra, sino de reconocerla e integrar responsablemente su energía.",
    "Convierte la reflexión en una acción pequeña, concreta y consciente."
  ],
  "systemNote": "Las correspondencias cabalísticas, herméticas, alquímicas y astrológicas varían según la escuela y el mazo. Esta guía utiliza asociaciones tradicionales como claves de lectura simbólica, sin presentarlas como una tabla universal ni como equivalencias psicológicas literales. La secuencia sigue el sistema Rider–Waite–Smith (La Fuerza VIII y La Justicia XI).",
  "guidingQuestion": "«¿Qué parte de mí está buscando hacerse consciente durante este ciclo?»"
} as const;

export const ARCANO_GUIDE_CIERRE = {
  "heading": "Cierre · El arcano como espejo, no como sentencia",
  "paragraphs": [
    "Tu arcano del 2027 no determina lo que te ocurrirá. Te ofrece un lenguaje para observar lo que ocurre dentro de ti: los conflictos que buscan conciencia, los recursos que puedes desarrollar, las proyecciones que puedes retirar y las partes de tu personalidad que necesitan ser escuchadas.",
    "Una lectura profunda no pregunta «¿qué me va a pasar?», sino «¿qué puedo llegar a comprender de mí a través de esta imagen?». El símbolo no sustituye la experiencia ni decide por la persona. Su valor está en abrir preguntas, despertar asociaciones y acompañar un trabajo consciente.",
    "Puedes volver a tu arcano durante el año y escribir cómo cambia tu relación con él. Observa qué frases te incomodan, qué imágenes te atraen y qué situaciones activan sus preguntas. No busques confirmar la carta en cada acontecimiento: permite que funcione como una herramienta de reflexión y no como un filtro que fuerce la realidad.",
    "El símbolo abre una puerta; el trabajo de atravesarla es tuyo."
  ],
  "footerLine": "LOS 22 ARCANOS MAYORES · GUÍA DE AUTOCONOCIMIENTO 2027 · Lectura simbólica · No predictiva"
} as const;

export const ARCANOS_2027: ArcanoEntry[] = [
  {
    "guideNumber": 0,
    "roman": "0",
    "name": "El Loco",
    "rawTitle": "0 · EL LOCO",
    "subtitle": "El comienzo, la apertura y la confianza en lo desconocido",
    "esencia": "El Loco representa la conciencia antes de quedar completamente definida por sus certezas. Es la energía psíquica que se atreve a salir de lo conocido y a escuchar una posibilidad todavía sin forma. Como imagen del viajero interior, invita a comenzar un proceso sin exigir garantías absolutas.",
    "luminosa": "En su expresión luminosa, su luz es la espontaneidad, la curiosidad y la capacidad de renovar la mirada. En clave junguiana, puede relacionarse con el impulso de la psique hacia una experiencia nueva y con la disposición a escuchar lo que aún no ha sido integrado en la identidad consciente.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece cuando la libertad se convierte en evasión, irresponsabilidad o rechazo de todo compromiso. También puede manifestarse como ingenuidad: llamar intuición a la impulsividad, o confundir apertura con ausencia de límites. Pregúntate si estás huyendo de algo bajo la apariencia de comenzar de nuevo.",
    "integracion": "La invitación a integrar esta energía consiste en el trabajo interior consiste en recuperar la capacidad de asombro sin renunciar al discernimiento. Dar un primer paso no exige conocer todo el camino, pero sí reconocer las consecuencias de las propias decisiones.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿En qué área de mi vida necesito permitirme empezar de nuevo? ¿Qué llamo libertad que quizá sea miedo a comprometerme?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: el cero como potencial y totalidad no diferenciada; el viajero como imagen del umbral. En lecturas herméticas, puede evocar el principio de posibilidad anterior a la manifestación."
  },
  {
    "guideNumber": 1,
    "roman": "I",
    "name": "El Mago",
    "rawTitle": "I · EL MAGO",
    "subtitle": "La voluntad consciente y el poder de dar forma",
    "esencia": "El Mago es la imagen de la conciencia que descubre que puede participar activamente en la transformación de su realidad. Sobre la mesa aparecen herramientas: recursos internos, capacidades, lenguaje, atención y voluntad. No se trata de dominarlo todo, sino de aprender a utilizar con conciencia aquello que ya está disponible.",
    "luminosa": "En su expresión luminosa, su luz es la iniciativa, la creatividad y la capacidad de traducir una intención en acción. Desde una lectura psicológica, representa la función mediadora de la conciencia: nombrar, ordenar, elegir y poner en relación distintos aspectos de la experiencia.",
    "sombra": "Al encontrarse con la sombra, su sombra puede expresarse como manipulación, exceso de control, promesas grandiosas o identificación con una imagen de poder. También puede haber una distancia entre lo que se dice y lo que se hace. El Mago pregunta si utilizas tus talentos para crear o para convencer, impresionar y controlar.",
    "integracion": "La invitación a integrar esta energía consiste en el aprendizaje es alinear palabra, intención y conducta. Reconocer tus recursos sin inflar el ego; actuar con precisión, honestidad y responsabilidad. La verdadera maestría comienza cuando la voluntad está al servicio de algo más profundo que la necesidad de reconocimiento.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué capacidad estoy subestimando? ¿Dónde uso mi inteligencia o mi palabra para evitar mostrarme vulnerable?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: la mesa como mundo de posibilidades; los cuatro emblemas como recursos elementales. En clave hermética, evoca el principio de correspondencia entre mundo interior y acción exterior."
  },
  {
    "guideNumber": 2,
    "roman": "II",
    "name": "La Sacerdotisa",
    "rawTitle": "II · LA SACERDOTISA",
    "subtitle": "El silencio, la intuición y el conocimiento interior",
    "esencia": "La Sacerdotisa custodia el umbral entre lo visible y lo no dicho. Su imagen invita a detener la reacción inmediata y escuchar los contenidos que emergen desde una profundidad menos accesible a la razón. No todo lo verdadero llega primero como explicación; a veces aparece como sueño, sensación, símbolo o intuición que necesita tiempo.",
    "luminosa": "En su expresión luminosa, su luz es la receptividad, la contemplación y la capacidad de sostener el misterio sin apresurarse a resolverlo. En términos junguianos, puede representar una actitud de escucha hacia el inconsciente y una relación más consciente con el mundo interior.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como secretismo, pasividad, frialdad o refugio permanente en la introspección. También puede confundirse intuición con temor, prejuicio o fantasía. Guardar silencio no siempre es sabiduría: a veces es evitar una conversación necesaria.",
    "integracion": "La invitación a integrar esta energía consiste en el trabajo consiste en crear espacios de escucha y luego contrastar lo percibido con la realidad. Registrar sueños, observar repeticiones emocionales y permitir que una imagen revele sus asociaciones personales, sin convertirla en una verdad incuestionable.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué sé en un nivel profundo pero todavía no me permito reconocer? ¿Qué silencio me nutre y cuál me mantiene oculto?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: el velo y las columnas como umbral entre polaridades; la luna como imagen de los ritmos y de lo reflejado. En tradiciones esotéricas se vincula con el misterio y el conocimiento velado."
  },
  {
    "guideNumber": 3,
    "roman": "III",
    "name": "La Emperatriz",
    "rawTitle": "III · LA EMPERATRIZ",
    "subtitle": "La creatividad, el cuerpo y la capacidad de nutrir",
    "esencia": "La Emperatriz expresa la fuerza generadora de la vida: crear, cuidar, dar forma y permitir que algo crezca. Su territorio es la experiencia encarnada: el cuerpo, la naturaleza, el placer, la sensibilidad y los vínculos que hacen posible la fecundidad en sentido amplio.",
    "luminosa": "En su expresión luminosa, su luz es la capacidad de nutrir proyectos y relaciones sin perder contacto con las propias necesidades. Puede leerse como una imagen de la función creadora de la psique y de la relación con lo materno, tanto en su dimensión personal como arquetípica.",
    "sombra": "Al encontrarse con la sombra, la sombra puede tomar la forma de sobreprotección, dependencia, complacencia o necesidad de ser indispensable. También puede expresarse como desconexión del cuerpo, vergüenza del placer o dificultad para recibir. Cuidar a otros puede convertirse en una manera de no atender la propia vida.",
    "integracion": "La invitación a integrar esta energía consiste en el proceso de integración pide cultivar una creatividad que no se sacrifique ni invada. Nutrir no es controlar el crecimiento ajeno. Es aprender a ofrecer presencia, límites y condiciones fértiles, respetando los tiempos del cuerpo y de cada proceso.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué necesita ser nutrido en mí? ¿Dónde doy demasiado para sentirme necesario o querida?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: la tierra fértil, la vegetación y el ciclo de gestación. En clave alquímica, evoca la materia viva que recibe, transforma y hace nacer."
  },
  {
    "guideNumber": 4,
    "roman": "IV",
    "name": "El Emperador",
    "rawTitle": "IV · EL EMPERADOR",
    "subtitle": "La estructura, los límites y la autoridad interior",
    "esencia": "El Emperador representa la capacidad de establecer orden, dirección y límites. Su función no es sofocar la vida, sino ofrecer una estructura donde la energía pueda organizarse. Habla de responsabilidad, discernimiento y de la construcción de una autoridad que no dependa únicamente de la aprobación externa.",
    "luminosa": "En su expresión luminosa, su luz es la estabilidad, la claridad de criterio y la capacidad de sostener decisiones. En el desarrollo psicológico, puede relacionarse con la consolidación del yo y con una función paterna simbólica que brinda marco, protección y orientación.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como rigidez, autoritarismo, perfeccionismo o miedo a perder el control. También puede surgir como una autoridad interior debilitada: dificultad para decir no, sostener límites o asumir las consecuencias de una elección.",
    "integracion": "La invitación a integrar esta energía consiste en integrar este arcano implica distinguir firmeza de dureza. Crear estructuras que sirvan a la vida, no que la encarcelen. Revisar las reglas heredadas y decidir cuáles expresan valores propios y cuáles siguen gobernando por miedo.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué límite necesito establecer? ¿Qué norma sigo obedeciendo aunque ya no represente mis valores?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: el trono, la piedra y la montaña como imágenes de estabilidad. Tradicionalmente se asocia con el principio de orden y con la dimensión estructurante de la autoridad."
  },
  {
    "guideNumber": 5,
    "roman": "V",
    "name": "El Sumo Sacerdote",
    "rawTitle": "V · EL SUMO SACERDOTE",
    "subtitle": "El sentido, la tradición y la sabiduría que se vuelve experiencia",
    "esencia": "El Sumo Sacerdote representa los sistemas de significado que transmiten valores, prácticas y formas de comprender lo sagrado. Invita a examinar la relación con la tradición, la enseñanza, la comunidad y las creencias que organizan la vida interior.",
    "luminosa": "En su expresión luminosa, su luz es la capacidad de aprender, encontrar orientación y participar de una tradición sin dejar de pensar. Desde una perspectiva junguiana, las imágenes religiosas y los símbolos colectivos pueden ofrecer lenguajes para experiencias numinosas y para necesidades profundas de sentido.",
    "sombra": "Al encontrarse con la sombra, la sombra se manifiesta como dogmatismo, obediencia ciega, culpa impuesta o dependencia de una autoridad espiritual. También puede aparecer como rebeldía automática: rechazar toda enseñanza sin preguntarse qué verdad podría contener.",
    "integracion": "La invitación a integrar esta energía consiste en el trabajo consiste en diferenciar la experiencia espiritual viva de la repetición mecánica de fórmulas. Una enseñanza se integra cuando transforma la conducta y amplía la conciencia, no cuando se utiliza para sentirse superior o juzgar a los demás.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué creencias heredé sin examinarlas? ¿Qué enseñanza se ha convertido realmente en sabiduría vivida?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: las llaves, el umbral y la transmisión de conocimiento. En el lenguaje hermético, puede evocar la tradición iniciática y el paso de la información externa a la comprensión interior."
  },
  {
    "guideNumber": 6,
    "roman": "VI",
    "name": "Los Enamorados",
    "rawTitle": "VI · LOS ENAMORADOS",
    "subtitle": "La elección, la relación y la unión de opuestos",
    "esencia": "Los Enamorados hablan de una elección que compromete la totalidad de la persona. No se limitan al amor romántico: representan el encuentro con el otro y la tensión entre deseos, valores y posibilidades que no siempre pueden satisfacerse al mismo tiempo.",
    "luminosa": "En su expresión luminosa, su luz es la capacidad de elegir desde la conciencia y de reconocer al otro como alguien distinto, no como una extensión de las propias necesidades. En clave junguiana, la imagen puede abrir preguntas sobre proyecciones: aquello que atribuimos a otra persona y que también pertenece a nuestro mundo interior.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece cuando se delega la elección, se busca aprobación constante o se confunde fusión con intimidad. También puede expresarse mediante idealización, celos, dependencia o el rechazo de una parte de uno mismo que se proyecta en la pareja.",
    "integracion": "La invitación a integrar esta energía consiste en integrar este arcano exige retirar proyecciones y asumir la responsabilidad de elegir. Amar no significa perder la individualidad; elegir un camino también implica reconocer y elaborar aquello a lo que se renuncia.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué estoy proyectando en otra persona? ¿Qué elección sería coherente con mis valores, aunque no satisfaga todas mis expectativas?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: la unión de polaridades y la tensión entre opuestos. En alquimia, puede relacionarse con la coniunctio, la unión simbólica de principios diferenciados."
  },
  {
    "guideNumber": 7,
    "roman": "VII",
    "name": "El Carro",
    "rawTitle": "VII · EL CARRO",
    "subtitle": "La dirección, la voluntad y la integración de fuerzas",
    "esencia": "El Carro representa el movimiento de una conciencia que busca dirección. Las fuerzas que tiran del vehículo pueden ser distintas e incluso contradictorias; el desafío no es negar esa tensión, sino aprender a conducirla sin quedar arrastrado por ella.",
    "luminosa": "En su expresión luminosa, su luz es la determinación, la autonomía y la capacidad de avanzar con propósito. Psicológicamente, sugiere la tarea de coordinar impulsos, emociones y pensamiento para que la energía personal no se disperse.",
    "sombra": "Al encontrarse con la sombra, la sombra puede expresarse como ambición compulsiva, necesidad de demostrar, prisa o control excesivo. También como una identidad construida alrededor de ganar, avanzar y no detenerse nunca. El movimiento puede convertirse en una huida del mundo emocional.",
    "integracion": "La invitación a integrar esta energía consiste en el trabajo interior consiste en preguntarse quién conduce. Definir una dirección propia, revisar la motivación y aprender a detenerse cuando el avance se vuelve una forma de desconexión. La voluntad madura sabe cuándo actuar y cuándo escuchar.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Hacia dónde dirijo mi energía y por qué? ¿Qué emoción intento dejar atrás manteniéndome siempre ocupado?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: el vehículo como personalidad en movimiento y las fuerzas opuestas como energías que requieren conducción. Evoca el dominio consciente de la tensión entre polaridades."
  },
  {
    "guideNumber": 8,
    "roman": "VIII",
    "name": "La Fuerza",
    "rawTitle": "VIII · LA FUERZA",
    "subtitle": "La integración del instinto y la compasión consciente",
    "esencia": "La Fuerza muestra una relación íntima entre conciencia e instinto. La figura no vence a la bestia mediante violencia; establece una relación con ella. La imagen sugiere que la energía instintiva puede ser escuchada, contenida y transformada sin ser humillada ni reprimida.",
    "luminosa": "En su expresión luminosa, su luz es el coraje sereno, la paciencia y la capacidad de sostener emociones intensas. Desde una mirada junguiana, invita a reconocer la energía de la sombra y de los impulsos como parte de la totalidad psíquica, en vez de identificarse ciegamente con ellos o expulsarlos.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como represión, explosividad, dominación o una falsa suavidad que esconde resentimiento. También puede haber miedo a la propia vitalidad, al deseo, a la rabia o a la fuerza personal.",
    "integracion": "La invitación a integrar esta energía consiste en integrar la Fuerza significa desarrollar una relación ética con los impulsos: reconocerlos, comprender qué necesidad expresan y decidir cómo actuar. La compasión no es permisividad; es una forma de firmeza que no necesita violencia.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué impulso intento domesticar sin comprenderlo? ¿Cómo puedo reconocer mi rabia, deseo o miedo sin dejar que decidan por mí?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: el león como instinto y vitalidad; la figura humana como conciencia capaz de relacionarse con esa energía. El símbolo de infinito sugiere continuidad y transformación."
  },
  {
    "guideNumber": 9,
    "roman": "IX",
    "name": "El Ermitaño",
    "rawTitle": "IX · EL ERMITAÑO",
    "subtitle": "La soledad fértil y la búsqueda de una verdad propia",
    "esencia": "El Ermitaño representa el retiro necesario para escuchar una orientación interior. No es aislamiento como castigo, sino una pausa frente al ruido colectivo. Su lámpara no ilumina todo el camino: revela el siguiente paso posible.",
    "luminosa": "En su expresión luminosa, su luz es la introspección, la madurez y la capacidad de distinguir la propia voz de las expectativas externas. Puede relacionarse con el proceso de individuación: una búsqueda de sentido que exige apartarse temporalmente de identificaciones colectivas.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como aislamiento defensivo, superioridad moral, frialdad o temor al encuentro. También como búsqueda interminable de respuestas que evita el riesgo de vivir. La soledad puede convertirse en refugio frente a la vulnerabilidad.",
    "integracion": "La invitación a integrar esta energía consiste en el aprendizaje consiste en alternar retiro y participación. Escuchar la propia verdad sin convertirla en una torre. La sabiduría interior se prueba en la manera de relacionarse con el mundo y con los demás.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué necesito escuchar lejos del ruido? ¿Mi soledad me ayuda a encontrarme o me protege de ser visto?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: la lámpara como conciencia limitada pero suficiente; la montaña como búsqueda y elevación. Evoca la figura del sabio y la luz interior."
  },
  {
    "guideNumber": 10,
    "roman": "X",
    "name": "La Rueda de la Fortuna",
    "rawTitle": "X · LA RUEDA DE LA FORTUNA",
    "subtitle": "Los ciclos, la transformación y la relación con lo imprevisible",
    "esencia": "La Rueda recuerda que la existencia está atravesada por ciclos, cambios y movimientos que no dependen enteramente de la voluntad individual. Su mensaje no es que algo externo vaya a ocurrir, sino que la conciencia puede aprender a reconocer patrones y a relacionarse de otra manera con la impermanencia.",
    "luminosa": "En su expresión luminosa, su luz es la flexibilidad, la perspectiva y la capacidad de descubrir sentido en los cambios. Desde la psicología analítica, puede invitar a observar repeticiones: complejos, hábitos y escenas que parecen regresar hasta que se hacen conscientes.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como fatalismo, superstición o necesidad de controlar cada giro. También como repetición inconsciente: atribuir todo al destino cuando quizá se está reproduciendo una respuesta aprendida.",
    "integracion": "La invitación a integrar esta energía consiste en el trabajo es identificar el patrón sin culparse. Preguntar qué parte de la repetición depende de una reacción propia y qué parte exige aceptación. No todo puede controlarse, pero sí puede transformarse la manera de responder.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué ciclo se repite en mi vida? ¿Qué respuesta nueva podría introducir allí donde siempre reacciono igual?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: el círculo, el movimiento y las figuras que ascienden y descienden. En la tradición hermética, evoca la ley de los ciclos y la mutabilidad de las formas."
  },
  {
    "guideNumber": 11,
    "roman": "XI",
    "name": "La Justicia",
    "rawTitle": "XI · LA JUSTICIA",
    "subtitle": "La verdad, la responsabilidad y el equilibrio interior",
    "esencia": "La Justicia representa el discernimiento que busca mirar los hechos con claridad. Invita a revisar decisiones, consecuencias y responsabilidades, sin caer en la condena automática ni en la autojustificación.",
    "luminosa": "En su expresión luminosa, su luz es la honestidad, la ecuanimidad y la capacidad de reconocer la propia participación en una situación. Psicológicamente, puede señalar la necesidad de equilibrar la imagen que tenemos de nosotros mismos con aquello que realmente hacemos.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como juicio severo, perfeccionismo, racionalización o uso de la verdad como arma. También como evasión de responsabilidad: exigir justicia a los demás mientras se ignora la propia contribución al conflicto.",
    "integracion": "La invitación a integrar esta energía consiste en integrar este arcano requiere sostener una mirada justa hacia uno mismo: reconocer errores sin reducir la identidad a ellos, reparar cuando sea posible y establecer límites cuando corresponda. La responsabilidad libera energía que antes se gastaba en negar.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué verdad estoy evitando porque me obliga a asumir una responsabilidad? ¿Dónde necesito ser más justo conmigo y con los demás?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: la balanza como discernimiento y la espada como decisión clara. En el simbolismo hermético, puede evocar equilibrio, medida y consecuencia."
  },
  {
    "guideNumber": 12,
    "roman": "XII",
    "name": "El Colgado",
    "rawTitle": "XII · EL COLGADO",
    "subtitle": "La pausa, la rendición del ego y el cambio de perspectiva",
    "esencia": "El Colgado representa una suspensión voluntaria o inevitable de la mirada habitual. La imagen propone que, a veces, el avance interior no ocurre haciendo más, sino dejando de insistir en una forma de entender que ya no alcanza.",
    "luminosa": "En su expresión luminosa, su luz es la receptividad, la paciencia y la capacidad de contemplar una situación desde otro ángulo. Puede relacionarse con el encuentro con contenidos inconscientes que desorganizan temporalmente las certezas del yo y piden una nueva comprensión.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como victimismo, parálisis, sacrificio innecesario o espera pasiva de que algo externo resuelva la vida. También puede haber apego al sufrimiento como identidad o dificultad para abandonar una postura conocida.",
    "integracion": "La invitación a integrar esta energía consiste en el aprendizaje es distinguir entre rendición consciente y resignación. Soltar el control sobre lo que no depende de uno, pero conservar responsabilidad sobre lo que sí puede elegirse. La pausa debe abrir percepción, no convertirse en estancamiento.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué perspectiva me niego a considerar? ¿Qué estoy llamando sacrificio cuando en realidad es miedo a cambiar?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: la inversión de la figura como inversión de la conciencia; el árbol como eje entre planos. Evoca el sacrificio simbólico de una mirada limitada para acceder a otra comprensión."
  },
  {
    "guideNumber": 13,
    "roman": "XIII",
    "name": "La Muerte",
    "rawTitle": "XIII · LA MUERTE",
    "subtitle": "El final de una forma y la transformación profunda",
    "esencia": "La Muerte simboliza el cierre de una identidad, una etapa o una manera de organizar la experiencia. No anuncia una muerte física ni un acontecimiento inevitable. Su imagen habla de la transformación que exige reconocer que algo ha cumplido su ciclo y ya no puede sostenerse del mismo modo.",
    "luminosa": "En su expresión luminosa, su luz es la capacidad de soltar, elaborar pérdidas y permitir que una nueva forma de vida emerja. En términos psicológicos, puede representar el duelo por antiguas identificaciones y la reorganización de la personalidad cuando una verdad interior ya no puede ignorarse.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como apego, negación, destrucción impulsiva o fascinación con la ruptura. También como aferrarse a una identidad que ya no está viva, o terminar vínculos y proyectos sin elaborar lo que significaron.",
    "integracion": "La invitación a integrar esta energía consiste en integrar este arcano implica hacer duelo, reconocer lo que termina y conservar el aprendizaje sin quedar encadenado al pasado. Transformar no es borrar: es permitir que la experiencia encuentre un lugar nuevo dentro de la propia historia.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué forma de ser ya no expresa quién estoy llegando a ser? ¿Qué necesito despedir con respeto en lugar de seguir sosteniéndolo por miedo?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: el esqueleto como esencia que permanece tras la forma; el campo renovado como posibilidad de regeneración. En alquimia, evoca la nigredo, la descomposición necesaria para una transformación."
  },
  {
    "guideNumber": 14,
    "roman": "XIV",
    "name": "La Templanza",
    "rawTitle": "XIV · LA TEMPLANZA",
    "subtitle": "La integración, la medida y la circulación de la energía",
    "esencia": "La Templanza muestra una operación de mezcla y tránsito entre recipientes. Su imagen habla de integrar elementos distintos sin forzarlos a convertirse en lo mismo. El equilibrio no es inmovilidad: es una relación dinámica que permite que las diferencias encuentren una proporción habitable.",
    "luminosa": "En su expresión luminosa, su luz es la moderación, la paciencia y la capacidad de mediar entre opuestos. En una lectura junguiana, puede asociarse al trabajo de integración de contenidos conscientes e inconscientes, y a la búsqueda de una relación más amplia entre partes de la personalidad.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como tibieza, evasión del conflicto o adaptación excesiva. También como intentar armonizarlo todo antes de reconocer una verdad incómoda. La paz aparente puede ocultar necesidades y límites no expresados.",
    "integracion": "La invitación a integrar esta energía consiste en el trabajo consiste en practicar una integración real: escuchar los extremos, reconocer qué aporta cada uno y construir una respuesta nueva. No se trata de diluir la intensidad, sino de encontrar una forma consciente de canalizarla.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué dos partes de mí parecen incompatibles? ¿Qué tercera posibilidad podría surgir si dejo de obligarlas a vencer una sobre la otra?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: el agua que pasa de un recipiente a otro como circulación y transformación. En alquimia, evoca la mezcla, la disolución y la recomposición de elementos."
  },
  {
    "guideNumber": 15,
    "roman": "XV",
    "name": "El Diablo",
    "rawTitle": "XV · EL DIABLO",
    "subtitle": "La sombra, el deseo y las ataduras inconscientes",
    "esencia": "El Diablo confronta con aquello que nos domina cuando no lo reconocemos: deseos negados, compulsiones, dependencias, vergüenzas y pactos internos que limitan la libertad. No representa un mal absoluto; es una imagen provocadora para examinar la energía que queda atrapada en la inconsciencia.",
    "luminosa": "En su expresión luminosa, su luz es la posibilidad de recuperar vitalidad al mirar de frente lo que se había rechazado. Desde Jung, la sombra contiene rasgos que el yo no acepta como propios; reconocerlos permite dejar de proyectarlos y asumir una responsabilidad más completa sobre la propia energía.",
    "sombra": "Al encontrarse con la sombra, la sombra del arcano se intensifica cuando se moraliza el deseo, se culpa a otros de los propios impulsos o se confunde libertad con actuar compulsivamente. También cuando se romantiza lo destructivo o se utiliza el sufrimiento como excusa para no cambiar.",
    "integracion": "La invitación a integrar esta energía consiste en el camino de integración no consiste en obedecer todo deseo ni en reprimirlo, sino en comprenderlo. ¿Qué necesidad busca satisfacer? ¿Qué miedo lo alimenta? ¿Qué límite y qué elección consciente pueden devolver libertad?",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué hábito, deseo o vínculo tiene más poder sobre mí del que quisiera admitir? ¿Qué parte de mí proyecto como «mala» en los demás?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: las cadenas, la figura híbrida y el fuego como imágenes de energía instintiva y cautiverio psíquico. En alquimia, puede evocar la materia prima aún no transformada."
  },
  {
    "guideNumber": 16,
    "roman": "XVI",
    "name": "La Torre",
    "rawTitle": "XVI · LA TORRE",
    "subtitle": "La caída de las defensas y la liberación de una verdad",
    "esencia": "La Torre representa el derrumbe de una estructura psíquica que ya no puede contener la verdad. No anuncia una catástrofe: señala simbólicamente el momento en que una creencia, una máscara o una organización del yo revela sus límites.",
    "luminosa": "En su expresión luminosa, su luz es la lucidez que puede aparecer cuando se rompe una ilusión. En clave junguiana, puede relacionarse con la confrontación con contenidos inconscientes que desestabilizan la persona o la imagen idealizada que sosteníamos de nosotros mismos.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como apego a la crisis, dramatización, destrucción impulsiva o resistencia a revisar los propios cimientos. También como orgullo que prefiere defender una estructura falsa antes que reconocer vulnerabilidad.",
    "integracion": "La invitación a integrar esta energía consiste en integrar la Torre es permitir que caiga lo que se sostenía mediante negación, pero hacerlo con cuidado y responsabilidad. Después de la revelación viene la tarea de reconstruir sobre bases más honestas, sin confundir intensidad con profundidad.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué imagen de mí necesita ser revisada? ¿Qué estructura sostengo por miedo a descubrir quién soy sin ella?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: el rayo como irrupción de conciencia; la torre como construcción del ego o sistema de creencias; la caída como desidentificación."
  },
  {
    "guideNumber": 17,
    "roman": "XVII",
    "name": "La Estrella",
    "rawTitle": "XVII · LA ESTRELLA",
    "subtitle": "La esperanza, la autenticidad y la confianza en la vida",
    "esencia": "La Estrella representa una apertura serena después de la confrontación. Su imagen invita a recuperar una relación sencilla con la propia verdad, con el cuerpo y con la vida. No promete que todo será fácil: ofrece la posibilidad de volver a confiar sin negar la vulnerabilidad.",
    "luminosa": "En su expresión luminosa, su luz es la autenticidad, la inspiración y la capacidad de ofrecer algo al mundo sin agotarse. Puede leerse como una imagen de renovación psíquica: cuando la persona deja de sostener defensas rígidas, aparece una forma más espontánea de estar en la existencia.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como idealización, ingenuidad o espera pasiva de una salvación externa. También como exposición sin límites: entregar demasiado de uno mismo buscando aceptación o confundir esperanza con negar el dolor.",
    "integracion": "La invitación a integrar esta energía consiste en el trabajo consiste en cultivar una esperanza encarnada: pequeños actos que sostengan la vida, honestidad emocional y confianza acompañada de discernimiento. La autenticidad no exige exhibirse; requiere dejar de traicionarse.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué me devuelve la confianza en la vida? ¿Cómo puedo ser más auténtico sin abandonar mis límites?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: el agua como renovación y circulación; las estrellas como orientación. Evoca la luz que guía sin imponer un destino."
  },
  {
    "guideNumber": 18,
    "roman": "XVIII",
    "name": "La Luna",
    "rawTitle": "XVIII · LA LUNA",
    "subtitle": "El inconsciente, los sueños y la incertidumbre",
    "esencia": "La Luna abre un territorio ambiguo donde las imágenes, los temores y los deseos pueden mezclarse. Representa la experiencia de no ver con claridad y la necesidad de atravesar la incertidumbre sin convertir cada sensación en un hecho.",
    "luminosa": "En su expresión luminosa, su luz es la imaginación simbólica y la posibilidad de escuchar sueños, fantasías y emociones que contienen información sobre el mundo interior. En psicología junguiana, los sueños pueden ofrecer compensaciones o perspectivas distintas a la actitud consciente, siempre atendiendo a las asociaciones personales.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como proyección, autoengaño, ansiedad alimentada por fantasías o confusión entre intuición y temor. También como rechazo de lo irracional, que deja los contenidos inconscientes actuando sin ser reconocidos.",
    "integracion": "La invitación a integrar esta energía consiste en el aprendizaje es observar sin precipitar conclusiones. Registrar sueños y emociones, distinguir hechos de interpretaciones y buscar qué complejo puede estar activándose. La oscuridad no exige una respuesta inmediata; pide atención y paciencia.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué miedo estoy tratando como si fuera una certeza? ¿Qué imagen, sueño o emoción se repite y qué asociaciones despierta en mí?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: la luna como luz reflejada; el sendero entre aguas y torres como tránsito por lo desconocido. Se vincula con los ciclos, la imaginación y el mundo onírico."
  },
  {
    "guideNumber": 19,
    "roman": "XIX",
    "name": "El Sol",
    "rawTitle": "XIX · EL SOL",
    "subtitle": "La vitalidad, la conciencia y la expresión genuina",
    "esencia": "El Sol representa claridad, vitalidad y una relación más directa con la propia existencia. Su imagen evoca la posibilidad de vivir con mayor sencillez, sin ocultar constantemente la identidad detrás de máscaras o defensas.",
    "luminosa": "En su expresión luminosa, su luz es la alegría consciente, la creatividad y la capacidad de compartir la propia energía. Puede simbolizar una ampliación de la conciencia: aquello que antes permanecía confuso se vuelve visible y puede integrarse en una vida más coherente.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como inflación del ego, necesidad de ser el centro, optimismo forzado o negación de los aspectos difíciles. También como dependencia del reconocimiento: necesitar brillar para sentir que se existe.",
    "integracion": "La invitación a integrar esta energía consiste en integrar el Sol significa permitir la alegría sin convertirla en obligación. Reconocer los propios talentos y compartirlos sin superioridad; aceptar la claridad sin negar que la vida también contiene límites, duelo y contradicción.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Dónde puedo expresarme con más autenticidad? ¿Busco compartir mi luz o necesito que los demás la confirmen?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: el sol como conciencia y principio de claridad; el niño como espontaneidad renovada. En alquimia, el oro puede representar una imagen de plenitud y realización."
  },
  {
    "guideNumber": 20,
    "roman": "XX",
    "name": "El Juicio",
    "rawTitle": "XX · EL JUICIO",
    "subtitle": "El despertar de la conciencia y la llamada a responder",
    "esencia": "El Juicio representa el momento simbólico en que una verdad interior reclama ser escuchada. No anuncia un veredicto externo ni un acontecimiento futuro: plantea una revisión de la propia historia y la posibilidad de responder de una manera más consciente.",
    "luminosa": "En su expresión luminosa, su luz es el despertar, la renovación y la capacidad de reconocer una vocación interior. Desde Jung, puede asociarse al llamado de la individuación: la necesidad de dejar de vivir únicamente desde expectativas colectivas y asumir una relación más honesta con el propio centro.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como culpa persistente, autoacusación, superioridad moral o espera de que una autoridad otorgue permiso para cambiar. También como escuchar la llamada y posponer indefinidamente la respuesta.",
    "integracion": "La invitación a integrar esta energía consiste en el trabajo consiste en revisar el pasado sin quedar prisionero de él. Reconocer lo que pide reparación, agradecer lo aprendido y elegir qué respuesta concreta expresa hoy una conciencia más amplia. Despertar implica responsabilidad, no sentirse elegido por encima de otros.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué verdad lleva tiempo llamando mi atención? ¿Qué decisión podría expresar que ya no quiero vivir de manera automática?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: la trompeta como llamado y las figuras que se levantan como despertar. Evoca renovación, evaluación interior y renacimiento de la conciencia."
  },
  {
    "guideNumber": 21,
    "roman": "XXI",
    "name": "El Mundo",
    "rawTitle": "XXI · EL MUNDO",
    "subtitle": "La totalidad, la integración y la culminación de un ciclo interior",
    "esencia": "El Mundo representa una imagen de totalidad: los distintos elementos de la experiencia encuentran una relación más amplia. No significa perfección definitiva ni ausencia de conflictos, sino una mayor capacidad de incluir la propia historia, con sus luces y sombras, dentro de una identidad más integrada.",
    "luminosa": "En su expresión luminosa, su luz es la plenitud, la pertenencia y la capacidad de participar en la vida desde una perspectiva más completa. En clave junguiana, puede relacionarse simbólicamente con el Sí-mismo como imagen de totalidad psíquica, sin confundir la carta con el concepto psicológico en sentido estricto.",
    "sombra": "Al encontrarse con la sombra, la sombra aparece como perfeccionismo, sensación de haber llegado a una meta final o apego a una identidad de persona «evolucionada». También como dificultad para cerrar procesos y reconocer que toda integración abre nuevas preguntas.",
    "integracion": "La invitación a integrar esta energía consiste en integrar este arcano es aceptar la propia complejidad. Dar lugar a lo vivido, reconocer lo que aún permanece en proceso y actuar desde una identidad menos fragmentada. La totalidad no elimina las contradicciones: permite relacionarse con ellas de forma más consciente.",
    "preguntas": "Para profundizar en este proceso, conviene preguntarse: ¿Qué partes de mi historia puedo empezar a integrar en lugar de rechazar? ¿Cómo sería vivir desde una mayor coherencia, sin exigirme ser perfecto?",
    "simbologia": "Desde la simbología y las correspondencias herméticas, correspondencia simbólica: la corona o mandorla como totalidad; las cuatro figuras como organización de los elementos o funciones. Evoca culminación, integración y participación consciente en el conjunto."
  }
];

export const ARCANO_SLUGS = [
  'el-loco',
  'el-mago',
  'la-sacerdotisa',
  'la-emperatriz',
  'el-emperador',
  'el-sumo-sacerdote',
  'los-enamorados',
  'el-carro',
  'la-fuerza',
  'el-ermitano',
  'la-rueda-de-la-fortuna',
  'la-justicia',
  'el-colgado',
  'la-muerte',
  'la-templanza',
  'el-diablo',
  'la-torre',
  'la-estrella',
  'la-luna',
  'el-sol',
  'el-juicio',
  'el-mundo',
] as const;

export function arcanoImage(guideNumber: number): string {
  const index = Math.min(21, Math.max(0, guideNumber));
  return `/assets/almas/ilustraciones/arcanos/${String(index).padStart(2, '0')}-${ARCANO_SLUGS[index]}.jpg`;
}
