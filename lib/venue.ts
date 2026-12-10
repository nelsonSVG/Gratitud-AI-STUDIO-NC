/**
 * Datos públicos del espacio de Gratitud Coffee.
 * Una sola fuente para dirección y enlaces de ubicación.
 */

export const VENUE = {
  name: 'Gratitud Coffee',
  address: 'Carrera 82 # 23D-23, Modelia, Bogotá, Colombia',
  shortAddress: 'Cra. 82 #23D-23, Modelia',
  city: 'Bogotá',
  mapsDirections:
    'https://www.google.com/maps/dir/?api=1&destination=Carrera+82+%23+23D-23%2C+Modelia%2C+Bogot%C3%A1%2C+Colombia',
  mapsSearch:
    'https://www.google.com/maps/search/?api=1&query=Gratitud+Coffee+Modelia+Bogot%C3%A1',
  waze: 'https://waze.com/ul?q=Carrera%2082%20%2323D-23%2C%20Modelia%2C%20Bogot%C3%A1&navigate=yes',
} as const;
