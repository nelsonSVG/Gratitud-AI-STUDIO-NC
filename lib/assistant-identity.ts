export type AssistantBrand = 'gratitud' | 'almas';

export function assistantIdentity(brand: AssistantBrand) {
  return brand === 'almas'
    ? {
        name: 'Alma',
        brandName: 'Almas en Gratitud',
        subtitle: 'Acompañamiento de Almas en Gratitud',
        welcome:
          'Hola, soy Alma. Te acompaño a conocer las sesiones, cursos y encuentros de Almas en Gratitud. Si necesitas hablar con Felipe, te ayudo a encontrar el contacto.',
        placeholder: 'Consulta sobre sesiones, cursos o encuentros...',
        bubble: '¿Quieres conocer las sesiones o agendar con Felipe?',
        intro:
          'Estoy para ayudarte a encontrar la sesión, el curso o el encuentro que necesitas. Si prefieres, hablamos directo por WhatsApp.',
        primaryCta: { label: 'Ver sesiones', href: 'https://www.almasengratitud.com/servicios' },
        whatsappContext:
          'Hola Felipe, vengo desde la web de Almas en Gratitud y quisiera orientación sobre una sesión o el curso.',
      }
    : {
        name: 'Gracia',
        brandName: 'Gratitud Coffee',
        subtitle: 'Atención de Gratitud Coffee',
        welcome:
          'Hola, soy Gracia. Te ayudo a conocer nuestros cafés, el Meditation Kit, las catas y las experiencias de Gratitud Coffee. ¿Qué te gustaría explorar?',
        placeholder: 'Consulta sobre cafés, catas o experiencias...',
        bubble: '¿Te ayudo a elegir tu café o armar tu pedido?',
        intro:
          'Puedo contarte sobre nuestros cafés, el Meditation Kit, las catas y los próximos encuentros. Si quieres comprar, armamos tu pedido y lo confirmamos por WhatsApp.',
        primaryCta: { label: 'Ver cafés', href: '/cafes' },
        whatsappContext:
          'Hola Felipe, vengo desde la web de Gratitud Coffee y quisiera ayuda con mi pedido o una consulta.',
      };
}
