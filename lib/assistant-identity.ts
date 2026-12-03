export type AssistantBrand = 'gratitud' | 'almas';

export function assistantIdentity(brand: AssistantBrand) {
  return brand === 'almas'
    ? {
        name: 'Alma',
        brandName: 'Almas en Gratitud',
        welcome: 'Hola, soy Alma. Te acompaño a conocer las sesiones, cursos y encuentros de Almas en Gratitud. Si necesitas hablar con Felipe, te ayudo a encontrar el contacto.',
        placeholder: 'Consulta sobre sesiones, cursos o encuentros...',
      }
    : {
        name: 'Gracia',
        brandName: 'Gratitud Coffee',
        welcome: 'Hola, soy Gracia. Te ayudo a conocer nuestros cafés, el Meditation Kit, las catas y las experiencias de Gratitud Coffee. ¿Qué te gustaría explorar?',
        placeholder: 'Consulta sobre cafés, catas o experiencias...',
      };
}
