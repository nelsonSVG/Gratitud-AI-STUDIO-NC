/**
 * Datos públicos del podcast Interiormente (Spotify, verificado el 16 de
 * diciembre de 2026). Si el reproductor cambia, basta actualizar este archivo.
 * Un archivo de audio directo puede agregarse en `directAudioUrl` cuando Felipe
 * lo entregue; sin ese valor no se muestra reproductor de audio propio.
 */
export const ALMAS_PODCAST = {
  title: 'Interiormente',
  host: 'Felipe Trujillo',
  showUrl: 'https://open.spotify.com/show/63kFRY3r9w4KNoZRu8jXSm',
  embedUrl: 'https://open.spotify.com/embed/show/63kFRY3r9w4KNoZRu8jXSm?utm_source=generator',
  latestEpisodeTitle: 'Comprendiendo la locura',
  ratingLabel: '4.9 en Spotify',
  description:
    'En un mundo acelerado y ruidoso, encontrar espacios de silencio y conexión interior se vuelve esencial. Interiormente es un podcast dedicado a la filosofía contemporánea, la espiritualidad y la salud mental. Aquí encontrarás un refugio sonoro que te invita a pausar, respirar y sumergirte en el arte filosófico de la interioridad.',
  /** Opcional: archivo de audio directo (.mp3) cuando se entregue. */
  directAudioUrl: null as string | null,
  coverArtUrl:
    'https://image-cdn-ak.spotifycdn.com/image/ab67656300005f1f57abed816ae265384aaebd41',
} as const;
