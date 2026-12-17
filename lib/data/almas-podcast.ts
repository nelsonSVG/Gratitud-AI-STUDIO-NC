/**
 * Datos públicos del podcast Interiormente (Spotify, verificado el 16 de
 * diciembre de 2026). Si el reproductor cambia, basta actualizar este archivo.
 * Un archivo de audio directo puede agregarse en `directAudioUrl` cuando Felipe
 * lo entregue; sin ese valor no se muestra reproductor de audio propio.
 */
export const ALMAS_PODCAST_EPISODES = [
  { title: 'Comprendiendo la locura', dateLabel: '31 de agosto de 2025', durationLabel: '16 min 31 s', url: 'https://open.spotify.com/episode/3CvMdpWlVe7gLC0NAqw5Wf' },
  { title: 'Comprendiendo la depresión', dateLabel: '23 de agosto de 2025', durationLabel: '14 min 50 s', url: 'https://open.spotify.com/episode/0cw8Ri0HAD1PYrG8BHlPJ9' },
  { title: 'El trauma', dateLabel: '24 de febrero de 2025', durationLabel: '8 min 12 s', url: 'https://open.spotify.com/episode/1QfXIaeD3ytDdSEKAPFCGX' },
  { title: 'Síndromes del creer cristiano', dateLabel: '31 de julio de 2024', durationLabel: '25 min 27 s', url: 'https://open.spotify.com/episode/6xnpLObfcZNwFzJHddxRjt' },
  { title: 'Antidepresivos ISRS', dateLabel: '17 de julio de 2024', durationLabel: '17 min 33 s', url: 'https://open.spotify.com/episode/5KtlvJSz7KZTUieYSNHVQ5' },
  { title: 'Las emociones', dateLabel: '19 de junio de 2024', durationLabel: '14 min 19 s', url: 'https://open.spotify.com/episode/4RAjnYg9EJ2p4QMCaZ219c' },
  { title: 'El dolor', dateLabel: '5 de junio de 2024', durationLabel: '19 min 55 s', url: 'https://open.spotify.com/episode/1Oxxgdt6l0vBawf0EfnnDn' },
] as const;

export const ALMAS_PODCAST = {
  title: 'Interiormente',
  host: 'Felipe Trujillo',
  showUrl: 'https://open.spotify.com/show/63kFRY3r9w4KNoZRu8jXSm',
  // theme=0 fuerza el reproductor claro de Spotify, acorde con el modo claro del sitio.
  embedUrl: 'https://open.spotify.com/embed/show/63kFRY3r9w4KNoZRu8jXSm?utm_source=generator&theme=0',
  latestEpisodeTitle: 'Comprendiendo la locura',
  ratingLabel: '4.9 en Spotify',
  description:
    'En un mundo acelerado y ruidoso, encontrar espacios de silencio y conexión interior se vuelve esencial. Interiormente es un podcast dedicado a la filosofía contemporánea, la espiritualidad y la salud mental. Aquí encontrarás un refugio sonoro que te invita a pausar, respirar y sumergirte en el arte filosófico de la interioridad.',
  /** Opcional: archivo de audio directo (.mp3) cuando se entregue. */
  directAudioUrl: null as string | null,
  coverArtUrl:
    'https://image-cdn-ak.spotifycdn.com/image/ab67656300005f1f57abed816ae265384aaebd41',
} as const;
