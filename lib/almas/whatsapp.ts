const WHATSAPP_NUMBER = '573184796097';

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  course: 'Hola Felipe, me interesa el curso Magia I. ¿Me puedes compartir más información sobre las clases y la inscripción?',
  payment: 'Hola Felipe, quiero inscribirme en Magia I. Me gustaría consultar las opciones de pago o compartirte mi comprobante de transferencia.',
  faq: 'Hola Felipe, tengo una pregunta sobre el curso Magia I. ¿Me puedes ayudar?',
  general: 'Hola Felipe, me gustaría conocer más sobre Almas en Gratitud y el curso Magia I.',
} as const;
