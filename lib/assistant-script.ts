import { INITIAL_COFFEES } from './data/coffees';
import { KIT_NAVIDAD, formatCop } from './data/kit-navidad';
import { ALMAS_SERVICES, MEDITATION_KIT, SHARED_EVENTS, TASTING_MODALITIES, VENUE_HOURS } from './data/shared';
import { FELIPE_PROFILE } from './data/brands';
import { VENUE } from './venue';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from './links';
import type { AssistantBrand } from './assistant-identity';

/**
 * Respuestas guionadas de Gracia y Alma.
 *
 * Se resuelven antes de llamar a cualquier modelo. Cubren las preguntas
 * frecuentes de cada marca con datos confirmados del repositorio. Si la
 * pregunta no coincide, se devuelve null y el API decide: modelo si está
 * configurado, o escalado a WhatsApp. Nunca se responde "no disponible".
 */

export type ScriptReply = {
  text: string;
  whatsapp?: boolean;
};

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const has = (text: string, ...terms: string[]) => terms.some((term) => text.includes(term));

const cleanHours = (hours: string) => hours.replace(/\s*[–—-]\s*/g, ' a ');

const KIT_URL = `https://www.gratitud.shop${KIT_NAVIDAD.route}`;
const CAFES_URL = 'https://www.gratitud.shop/cafes';
const CATAS_URL = 'https://www.gratitud.shop/catas';
const AGENDA_URL = 'https://www.gratitud.shop/agenda';
const ESPACIO_URL = 'https://www.gratitud.shop/espacio';
const MEDITATION_URL = 'https://www.gratitud.shop/meditation-kit';
const ALMAS_SERVICES_URL = 'https://www.almasengratitud.com/servicios';
const MAGIA_URL = 'https://www.almasengratitud.com/magia-i';
const PODCAST_URL = 'https://www.almasengratitud.com/podcast';

const kitContents = KIT_NAVIDAD.includes.map((item) => item.title).join(' y ');
const kitPrice = formatCop(KIT_NAVIDAD.priceCents);
const coffeeNames = INITIAL_COFFEES.slice(0, 5)
  .map((coffee) => coffee.commercialName)
  .join(', ');

const gratitudReplies = {
  kit: `El Kit Navidad incluye ${kitContents}. Cuesta ${kitPrice} e incluye el café, no se cobra aparte. Se pide en ${KIT_URL}. El envío es contra entrega a toda Colombia y también puedes recogerlo en Gratitud Coffee, en Modelia, sin costo. La taza de la foto no está incluida.`,
  kitPrice: `El Kit Navidad cuesta ${kitPrice} e incluye la máquina de espresso portátil y la bolsa de 250 g del blend Ancestros. Puedes pedirlo en ${KIT_URL} o resolver dudas por WhatsApp ${WHATSAPP_DISPLAY}.`,
  shipping: `El envío es contra entrega a toda Colombia. El valor depende de tu ciudad y lo pagas al recibir. También puedes recoger en Gratitud Coffee, Cra. 82 #23D-23, Modelia, Bogotá, sin costo. Confirmamos el costo por WhatsApp antes de despachar.`,
  pickup: `Puedes recoger tu pedido en Gratitud Coffee (${VENUE.address}), sin costo. Coordinamos día y hora por WhatsApp ${WHATSAPP_DISPLAY}.`,
  address: `Estamos en ${VENUE.address}. Puedes ver cómo llegar y los horarios en ${ESPACIO_URL}.`,
  hours: `Nuestros horarios son: ${VENUE_HOURS.map((item) => `${item.days}, ${cleanHours(item.hours)}`).join('; ')}. Estamos en ${VENUE.address}.`,
  shippingCost: `El costo del envío depende de tu ciudad y se paga contra entrega. Te lo confirmamos por WhatsApp ${WHATSAPP_DISPLAY} antes de despachar. También puedes recoger en Gratitud Coffee, en Modelia, sin costo.`,
  warranty: `La garantía de la máquina está por confirmar con el proveedor. Te compartimos las condiciones por WhatsApp ${WHATSAPP_DISPLAY} antes de cerrar el pedido.`,
  coffees: `Tenemos microlotes de especialidad como ${coffeeNames} y más referencias. Puedes ver el catálogo completo en ${CAFES_URL}. Si me cuentas qué método usas, te ayudo a elegir.`,
  ancestros: `El blend Ancestros es Natural Pink Bourbon y Natural Caturra, con 60 horas de Mossto Anaerobic y Thermalshock. Sabe a cuerpo cremoso, cereza, uva y chocolate. Va incluido en el Kit Navidad.`,
  tastings: `Ofrecemos catas guiadas para personas, regalos, familias y empresas. Cada modalidad tiene su formato. Puedes verlas en ${CATAS_URL} o escribirnos por WhatsApp ${WHATSAPP_DISPLAY} para coordinar.`,
  meditation: `El Meditation Kit reúne: ${MEDITATION_KIT.contents.join('; ')}. Puedes verlo en ${MEDITATION_URL}. Precio y disponibilidad se confirman por WhatsApp ${WHATSAPP_DISPLAY}.`,
  agenda: `Los próximos encuentros son ${SHARED_EVENTS.map((event) => event.title).join(' y ')}. Fechas, cupos y condiciones se publican en ${AGENDA_URL} y se confirman por WhatsApp.`,
  payment: `Puedes pagar contra entrega o por transferencia. Confirmamos el pedido, el costo del envío y la forma de pago por WhatsApp antes de despachar.`,
  contact: `Escríbenos por WhatsApp al ${WHATSAPP_DISPLAY}. Respondemos en horario del local y te ayudamos con cafés, el Kit Navidad, catas o pedidos.`,
  greeting: `Hola, soy Gracia. Te ayudo con el Kit Navidad, los cafés, las catas y el espacio de Gratitud Coffee. ¿Qué te gustaría saber?`,
  thanks: `Con gusto. Si necesitas algo más sobre el café o el kit, aquí estoy.`,
  priceGeneral: `El Kit Navidad cuesta ${kitPrice} e incluye máquina y café. Si preguntas por otro producto, dime cuál y te confirmo el precio por WhatsApp ${WHATSAPP_DISPLAY}.`,
};

const almasReplies = {
  services: `Acompaño procesos con ${ALMAS_SERVICES.map((service) => service.name).join('; ')}. Puedes ver el detalle en ${ALMAS_SERVICES_URL} o contarme qué necesitas para orientarte.`,
  tarot: `El tarot terapéutico y evolutivo es una lectura simbólica para autoconocimiento y toma de decisiones. Es una sesión individual. Para coordinar fecha y valor, escríbenos por WhatsApp ${WHATSAPP_DISPLAY}.`,
  constellations: `Las constelaciones familiares exploran vínculos, pertenencia e historias familiares. Las tarológicas integran el tarot con la mirada sistémica. Se coordinan por WhatsApp ${WHATSAPP_DISPLAY}.`,
  energy: `Las sanaciones, limpiezas y liberaciones energéticas son acompañamientos simbólicos y energéticos, presenciales o a distancia según el caso. Se coordinan por WhatsApp ${WHATSAPP_DISPLAY}.`,
  magia: `Magia I es el curso introductorio de ocho módulos sobre fundamentos de la práctica mágica. La información vigente, fechas y condiciones están en ${MAGIA_URL}.`,
  felipe: `${FELIPE_PROFILE.name} es ${FELIPE_PROFILE.credential}. ${FELIPE_PROFILE.disclaimer}`,
  appointments: `Las sesiones se coordinan directamente por WhatsApp ${WHATSAPP_DISPLAY}. No hay agenda automática conectada, así que confirmamos contigo la fecha y el valor antes de reservar.`,
  podcast: `Puedes escuchar el podcast de Almas en Gratitud en ${PODCAST_URL}. Si buscas un episodio en particular, escríbenos por WhatsApp ${WHATSAPP_DISPLAY}.`,
  contact: `Escríbenos por WhatsApp al ${WHATSAPP_DISPLAY}. Te orientamos con sesiones, el curso Magia I o cualquier duda de Almas en Gratitud.`,
  greeting: `Hola, soy Alma. Te acompaño a conocer las sesiones, el curso Magia I y los encuentros de Almas en Gratitud. ¿Qué te gustaría explorar?`,
  thanks: `Con gusto. Si necesitas algo más, aquí estoy.`,
};

export function scriptedReply(brand: AssistantBrand, question: string): ScriptReply | null {
  const text = normalize(question);
  if (!text) return null;

  if (brand === 'gratitud') {
    if (has(text, 'garantia', 'garantizar')) return { text: gratitudReplies.warranty, whatsapp: true };

    if (has(text, 'kit navidad', 'kit de navidad', 'combo navidad', 'kit de navid', 'navidad')) {
      if (has(text, 'precio', 'cuanto', 'vale', 'cuesta', 'costo')) {
        return { text: gratitudReplies.kitPrice };
      }
      return { text: gratitudReplies.kit };
    }

    if (has(text, 'envio', 'domicilio', 'contra entrega', 'contraentrega', 'despacho')) {
      if (has(text, 'cuanto', 'costo', 'vale', 'precio')) return { text: gratitudReplies.shippingCost };
      return { text: gratitudReplies.shipping };
    }

    if (has(text, 'recoger', 'recogida', 'recojo', 'modelia')) return { text: gratitudReplies.pickup };
    if (has(text, 'horario', 'abren', 'cierran', 'abierto')) return { text: gratitudReplies.hours };
    if (has(text, 'direccion', 'ubicacion', 'donde queda', 'donde estan', 'como llego', 'local')) {
      return { text: gratitudReplies.address };
    }

    if (has(text, 'meditation', 'meditacion')) return { text: gratitudReplies.meditation };
    if (has(text, 'cata', 'catas', 'cateo')) return { text: gratitudReplies.tastings };
    if (has(text, 'agenda', 'evento', 'solsticio', 'armonia', 'encuentro')) return { text: gratitudReplies.agenda };

    if (has(text, 'ancestros')) return { text: gratitudReplies.ancestros };
    if (has(text, 'cafe', 'cafes', 'catalogo', 'grano', 'molido', 'variedad', 'notas')) {
      return { text: gratitudReplies.coffees };
    }

    if (has(text, 'pago', 'pagar', 'transferencia', 'nequi', 'bre-b', 'bre b')) return { text: gratitudReplies.payment };
    if (has(text, 'whatsapp', 'contacto', 'hablar', 'telefono', 'persona', 'felipe')) return { text: gratitudReplies.contact };
    if (has(text, 'hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches')) return { text: gratitudReplies.greeting };
    if (has(text, 'gracias', 'muchas gracias')) return { text: gratitudReplies.thanks };
    if (has(text, 'precio', 'cuanto', 'vale', 'cuesta')) return { text: gratitudReplies.priceGeneral };

    return null;
  }

  if (has(text, 'magia', 'curso', 'formacion', 'clase')) return { text: almasReplies.magia };
  if (has(text, 'tarot', 'lectura')) return { text: almasReplies.tarot };
  if (has(text, 'constelacion')) return { text: almasReplies.constellations };
  if (has(text, 'sanacion', 'limpieza', 'energia', 'liberacion', 'trabajo energetico')) return { text: almasReplies.energy };
  if (has(text, 'servicio', 'servicios', 'sesion', 'sesiones', 'terapia')) return { text: almasReplies.services };
  if (has(text, 'felipe', 'profesor', 'docente', 'quien es')) return { text: almasReplies.felipe };
  if (has(text, 'cita', 'citas', 'agendar', 'reservar', 'disponibilidad', 'horario')) return { text: almasReplies.appointments };
  if (has(text, 'podcast', 'episodio', 'audio')) return { text: almasReplies.podcast };
  if (has(text, 'whatsapp', 'contacto', 'hablar', 'telefono')) return { text: almasReplies.contact };
  if (has(text, 'hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches')) return { text: almasReplies.greeting };
  if (has(text, 'gracias', 'muchas gracias')) return { text: almasReplies.thanks };

  return null;
}

export function escalationReply(brand: AssistantBrand): ScriptReply {
  const message =
    brand === 'gratitud'
      ? 'Ese detalle no lo tengo confirmado. Te paso con el equipo de Gratitud por WhatsApp para responderte bien.'
      : 'Ese detalle no lo tengo confirmado. Te paso con Felipe por WhatsApp para responderte bien.';

  return {
    text: message,
    whatsapp: true,
  };
}

export function escalationUrl(brand: AssistantBrand, question: string) {
  const context = question.trim().slice(0, 140);
  return buildWhatsAppUrl(
    brand === 'gratitud'
      ? `Hola, vengo de la web de Gratitud Coffee y tengo una consulta: ${context}`
      : `Hola Felipe, vengo de la web de Almas en Gratitud y tengo una consulta: ${context}`,
  );
}
