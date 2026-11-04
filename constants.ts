import { Artist, Release, Service, FAQItem, EquipmentItem, Course, Testimonial } from './types';

export const COURSES: Course[] = [
  {
    id: 1,
    title: 'CÓMO GRABARTE CORRECTAMENTE',
    description: 'Aprende las técnicas esenciales para capturar voces de calidad profesional desde tu home studio.',
    price: '$15.000',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop',
    features: ['Configuración de micrófono', 'Acústica básica', 'Niveles de ganancia', 'Tips de interpretación', 'Cadena de voces de Ableton y FL Studio'],
    ctaLink: '#',
  },
  {
    id: 2,
    title: 'BEATMAKING DESDE CERO',
    description: 'Domina el arte de crear instrumentales que golpeen fuerte. Desde la idea inicial hasta el beat final.',
    price: '$20.000',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop',
    features: ['Estructura de beats', 'Selección de sonidos', 'Drum patterns', 'Melodías pegadizas'],
    ctaLink: '#',
  },
  {
    id: 3,
    title: 'LANZAMIENTO DIGITAL',
    description: 'La guía definitiva para subir tu música a Spotify, Apple Music y todas las plataformas digitales.',
    price: '$12.000',
    image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=1974&auto=format&fit=crop',
    features: ['Distribuidoras digitales', 'Fechas de lanzamiento', 'Pitch a playlists', 'Estrategia de redes'],
    ctaLink: '#',
  },
  {
    id: 4,
    title: 'REGISTRO EN SADAIC',
    description: 'Protege tus derechos de autor y cobra las regalías que te corresponden. Paso a paso.',
    price: '$10.000',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop',
    features: ['Formularios necesarios', 'Trámites online', 'Cobro de regalías', 'Derechos de autor'],
    ctaLink: '#',
  },
];

export const ARTISTS: Artist[] = [
  {
    id: 1,
    name: 'PERRO PRIMO',
    image: 'https://images.genius.com/48c0592003df8d21754490892c9199f9.640x640x1.jpg',
    role: 'RKT · Cumbia 420',
    highlight: 'Producción en "Nika" & "Sponsor"',
    streams: '+25M Reproducciones',
  },
  {
    id: 2,
    name: 'L-GANTE',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/L-Gante_Conferencia_de_prensa_%2851861017602%29.jpg/960px-L-Gante_Conferencia_de_prensa_%2851861017602%29.jpg',
    role: 'Cumbia 420 · Urbano',
    highlight: 'Colaboraciones & Sesiones',
    streams: 'Artista Invitado',
  },
  {
    id: 3,
    name: 'DOBLE P',
    image: 'https://robertoramasso.com/wp-content/uploads/doble-p-papu-ramasso-productora-1.png',
    role: 'RKT · Urbano',
    highlight: 'Producción & Sesiones',
    streams: '+15M Reproducciones',
  },
  {
    id: 4,
    name: 'ROZE',
    image: 'https://cdn-images.dzcdn.net/images/artist/92d12480de5acda429f3406925ee5ed9/500x500-000000-80-0-0.jpg',
    role: 'Urbano · Cumbia',
    highlight: '"Perdido en Alcohol" ft. 18 Kilates',
    streams: '+19M Reproducciones',
  },
];

export const RELEASES: Release[] = [
  { 
    id: 1, 
    title: 'FOUR POLO SESSION #1', 
    artist: 'DsD',
    image: 'https://cdn-images.dzcdn.net/images/cover/f32fe11db036c8bf7561cd8aa83d7142/1900x1900-000000-80-0-0.jpg',
    link: 'https://youtu.be/KyTDV8blbwA?si=30y6AjfaW3YvjZUj&t=43',
    color: '#007BFF',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/bvmcdkzcxcn51dl3w7g1y/Opacalas.mp3?rlkey=41p7m93tr7fuhtsp6fy84zcqr',
    streams: 'Session En Vivo',
    tag: 'Session En Vivo'
  },
  { 
    id: 2, 
    title: 'MALDITO VISIONARIO', 
    artist: 'ELESEJOTA',
    image: 'https://i.ytimg.com/vi/PSZP9V_f-M0/maxresdefault.jpg',
    link: 'https://youtu.be/PSZP9V_f-M0?si=LmO8oSnN7vyjiRLT&t=5',
    color: '#3B82F6',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/ilbsne2z7bf688ueyd2u7/Maldito-Visionario.mp3?rlkey=4jdoad331jg9yn6iuiq0y5yl7',
    streams: 'Producción Completa',
    tag: 'Trap / Urbano'
  },
  { 
    id: 3, 
    title: 'SPONSOR', 
    artist: 'PERRO PRIMO',
    image: 'https://cdn-images.dzcdn.net/images/cover/b8572f6092ff34f1b6f5f839d8a57350/0x1900-000000-80-0-0.jpg',
    link: 'https://youtu.be/LOIeIhnaTNA?si=DRbI446wur2WpL4Q',
    color: '#FFFFFF',
    audio: 'https://dl.dropboxusercontent.com//scl/fi/vy2fky9ehoawopijex3hd/Sponsor-Chica-Bandida.mp3?rlkey=sv5taso707nrrmw9q9kvjon2f',
    streams: '+4M Plays',
    tag: 'RKT 420'
  },
  { 
    id: 4, 
    title: 'CUANDO TE SIENTAS SOLA', 
    artist: 'FRAN23',
    image: 'https://yt3.googleusercontent.com/5IZC067ZbUEQcasBNqcit_RPQKcECGfdOyNCDnMA_2fxP472tkzSSChSwTpbHPdaxqdCfbjZ=s900-c-k-c0x00ffffff-no-rj',
    link: 'https://www.youtube.com/watch?v=f3vcl7wrAhU',
    color: '#FACC15',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/10vdnlmxybomm9etr1uwi/Cuando-te-sientas-sola.mp3?rlkey=2n9bt0cs1r4qbf2p1gq5eqznf',
    streams: 'Single Oficial',
    tag: 'Reggaeton'
  },
  {
    id: 11,
    title: 'A CHILLAR A OTRA PARTE REMIX',
    artist: 'EL TECLA X BANDIDO X SANTIAGO CAÑETE',
    image: 'https://i.scdn.co/image/ab67616d0000b2732edcf6c0efe49cfdd01ed693',
    link: 'https://youtu.be/OkMbl-L3_6Y?si=rvAnXXMNU1y2qBYa',
    color: '#3B82F6',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/vdo139v0qu0kljcn4c0dj/El-Tecla-BANDIDO-Santiago-Ca-ete-ft-JCKC-A-Chillar-a-Otra-Parte-Remix-Video-Oficial.mp3?rlkey=41xmnlpa7oky80x3lg7m7ey9d',
    streams: '+12M Plays',
    tag: 'Cumbia / Remix'
  },
  { 
    id: 5, 
    title: 'AMOR FALLIDO', 
    artist: 'FRAN23 X RAMA VELAZQUEZ',
    image: 'https://i.ytimg.com/vi/oBjOarVGh1Y/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD85pPOgYZuhXFBp1MxbXRgmyVdHQ',
    link: 'https://www.youtube.com/watch?v=oBjOarVGh1Y',
    color: '#60A5FA',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/ymwatpdloqywdlfpg2q8s/AMOR-FALLIDO-Fran23-ft-Rama-velazquez.mp3?rlkey=somx0x5e6fvnr5c0mvpbk2zxh',
    streams: 'Colaboración',
    tag: 'Melódico'
  },
  { 
    id: 6, 
    title: 'NIKA', 
    artist: 'PERRO PRIMO',
    image: 'https://i.ytimg.com/vi/LOIeIhnaTNA/sddefault.jpg',
    link: 'https://youtu.be/LOIeIhnaTNA?si=TvTj6L0WfnNmbIjk',
    color: '#2563EB',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/o9y6eg4k58cbdg2vle76p/Perro-Primo-DT.Bilardo-Karim-ABL-NiKA-Video-Oficial-RKT-420.mp3?rlkey=fb8lmdkf4obt1g6k5zdv59nnx',
    streams: '+8.5M Plays',
    tag: 'ft. DT.Bilardo & Karim ABL'
  },
  {
    id: 7,
    title: 'FACULTAD',
    artist: 'ALMAX X ROGGERO ALEX X VILL MENEDO',
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a8/5f/b3/a85fb35c-81a4-f217-7401-2e05e51d770b/199891161843_cover.jpg/1200x630bb.jpg',
    link: 'https://www.youtube.com/watch?v=sPaxiGz3Je0',
    color: '#007BFF',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/icot74ro8ju33gbbtwd93/ALMAX-Roggero-Alex-Vill-Menedo-Facultad.mp3?rlkey=ummf3idsen2bjqmhwen1kzu24',
    streams: 'Producción',
    tag: 'Urbano'
  },
  {
    id: 8,
    title: 'LA LLUVIA',
    artist: 'DIAVLERO',
    image: 'https://cdn-images.dzcdn.net/images/cover/6d4f2b52335f6b6a43f8f5876bacbead/1900x1900-000000-80-0-0.jpg',
    link: '#',
    color: '#3B82F6',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/vncl2fsxjzj0vx3dmlekx/La-Lluvia.mp3?rlkey=z5zhzxvu5vxeacweeot68a820',
    streams: 'Single',
    tag: 'Single'
  },
  {
    id: 9,
    title: 'PERDIDO EN ALCOHOL',
    artist: '18 KILATES X ROZE',
    image: 'https://i.scdn.co/image/ab67616d0000b273b686c0c4089d39660516eae5',
    link: 'https://youtu.be/9DllhYE6Lz4?si=eGDvOlot_0GlQx4C',
    color: '#FFFFFF',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/2ub20wu81e62zmbtjmivg/18-Kilates-X-Roze-Perdido-en-Alcohol-prod.-JCKC-Video-Oficial.mp3?rlkey=u7sd8kq5z6hkruumb763i4fjt',
    streams: '+19M Plays',
    tag: 'Cumbia'
  },
  {
    id: 10,
    title: 'LO PROFUNDO DEL DESEO',
    artist: 'GARÇA',
    image: 'https://lh3.googleusercontent.com/KsUIG0TTgtnBhZ-scpMQ7dvOTO84Mvv3yWZvHsEzsVoEWTG8Ob_fIDRjRbCiJRUqLvs9d0luJlDxZkYs=w544-h544-l90-rj',
    link: 'https://open.spotify.com/intl-es/track/2E4brvUocf0PROT7CdDLN3?si=689fc80036a4403c',
    color: '#D1D5DB',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/zxmduth41raug3tts8oyq/Gar-a-Lo-Profundo-Del-Deseo-Master-44-24.mp3?rlkey=6jwtur0ggibruf76k7rulo7uq',
    streams: 'Master 44/24',
    tag: 'Master 44/24'
  },
];

export const SERVICES: Service[] = [
  {
    id: 'basic',
    title: 'BÁSICO',
    subtitle: 'Ideal si ya tenés la pista y querés grabar y mezclar tus voces',
    price: '$70.000',
    priceUnit: '/sesión',
    ctaText: 'RESERVAR BÁSICO',
    icon: 'mic',
    idealFor: 'Pensado para artistas que ya cuentan con el beat y buscan grabar cómodos con una mezcla y master limpios.',
    installments: 'Reserva de turno con seña',
    deliveryTime: 'Entrega estimada: 5 a 7 días hábiles',
    features: [
      '2 Horas de Grabación con acompañamiento vocal',
      'Afinación Vocal detallada (Melodyne + Auto-Tune)',
      'Mezcla de Voces sobre tu pista',
      'Mastering Digital listo para plataformas',
      'Revisiones incluidas para ajustar detalles',
    ],
  },
  {
    id: 'standard',
    title: 'ESTÁNDAR',
    subtitle: 'Tu canción producida desde cero, trabajando juntos cada detalle',
    price: '$160.000',
    priceUnit: '/track completo',
    ctaText: 'RESERVAR ESTÁNDAR',
    recommended: true,
    icon: 'waveform',
    idealFor: 'Para venir con una idea o letra y armar la instrumental y las voces de cero en el estudio.',
    installments: 'Hasta 2 pagos sin interés de $80.000',
    deliveryTime: 'Se abona 50% al reservar y 50% al terminar',
    features: [
      'Beat Personalizado desde cero (opción de exclusividad)',
      '4 Horas de Grabación + Guía y Dirección Vocal',
      'Producción de arreglos, cortes y coros',
      'Mezcla Completa por pistas + Mastering Final',
      'Entrega de Stems y pista para cantar en vivo',
    ],
  },
  {
    id: 'premium',
    title: 'PREMIUM',
    subtitle: 'Producción completa + Contenido visual grabado en el estudio',
    price: '$210.000',
    priceUnit: '/producción + video',
    ctaText: 'RESERVAR PREMIUM',
    icon: 'disc',
    idealFor: 'Para llevarte la canción terminada con beat exclusivo y material visual listo para compartir en redes.',
    installments: 'Hasta 2 pagos sin interés de $105.000',
    deliveryTime: 'Incluye formatos para YouTube, Reels y TikTok',
    features: [
      '6 Horas de Estudio + Beat 100% Exclusivo',
      'Video Sesión Visualizer en el Estudio (multiplataforma, reel y vertical)',
      'Sesión de Fotos en el estudio para portada y redes',
      'Mezcla Profesional + Mastering Final',
      'Asesoramiento para el lanzamiento digital',
      'Entrega de Stems + Acapella + Pista de show',
    ],
  },
  {
    id: 'deluxe',
    title: 'DELUXE',
    subtitle: 'Producción integral de audio y videoclip para proyectos a medida',
    price: 'Personalizado',
    priceUnit: '/proyecto',
    ctaText: 'CONSULTAR POR DELUXE',
    icon: 'crown',
    idealFor: 'Trabajo conjunto de producción musical, mastering junto a DT.Bilardo y realización audiovisual completa.',
    installments: 'Presupuesto armado según cada proyecto',
    features: [
      'Producción Musical Completa en Pasillo17',
      'Mastering Oficial por DT.Bilardo',
      'Videoclip Oficial junto a @FourPolo',
      'Material de difusión para redes (Reels y TikTok)',
      'Acompañamiento en la estrategia de salida',
      'Distribución en plataformas digitales',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    artist: 'FRAN23',
    track: 'Cuando Te Sientas Sola / Amor Fallido',
    quote: 'Lo mejor del estudio es la buena onda y la paciencia para laburar cada toma. Alejo te guía un montón al momento de grabar y te sentís súper cómodo desde que entrás.',
    metric: 'Cliente del Estudio',
    planUsed: 'Plan Estándar',
    avatar: 'https://yt3.googleusercontent.com/5IZC067ZbUEQcasBNqcit_RPQKcECGfdOyNCDnMA_2fxP472tkzSSChSwTpbHPdaxqdCfbjZ=s900-c-k-c0x00ffffff-no-rj',
  },
  {
    id: 2,
    artist: 'ELESEJOTA',
    track: 'Maldito Visionario',
    quote: 'Fuimos con una idea y armamos el tema de cero. Además de cómo sonó el master final, habernos llevado el Visualizer grabado en el estudio nos re sirvió para mover el lanzamiento en redes.',
    metric: 'Producción + Video',
    planUsed: 'Plan Premium',
    avatar: 'https://i.ytimg.com/vi/PSZP9V_f-M0/maxresdefault.jpg',
  },
  {
    id: 3,
    artist: 'DsD',
    track: 'Four Polo Session #1',
    quote: 'Se nota mucho la dedicación que le pone a los detalles de la mezcla y los arreglos del beat. Siempre predispuesto a escuchar lo que buscás como artista.',
    metric: 'Session en Estudio',
    planUsed: 'Producción Completa',
    avatar: 'https://cdn-images.dzcdn.net/images/cover/f32fe11db036c8bf7561cd8aa83d7142/1900x1900-000000-80-0-0.jpg',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: '¿Cómo funcionan los 2 pagos sin interés en los planes Estándar y Premium?',
    answer: 'Para que sea más accesible, podés señar tu sesión con el 50% al momento de reservar la fecha ($80.000 en el Plan Estándar o $105.000 en el Plan Premium) y abonar el 50% restante una vez que terminamos el trabajo.',
  },
  {
    id: 2,
    question: 'Es mi primera vez pisando un estudio, ¿me van guiando?',
    answer: 'Sí, quedate tranquilo. La idea es que te sientas como en casa: vamos probando tomas sin apuro y te voy acompañando con sugerencias de melodías, entonación y tiempos para que disfrutes la sesión.',
  },
  {
    id: 3,
    question: '¿Qué incluye la Video Sesión Visualizer del Plan Premium ($210K)?',
    answer: 'Grabamos tu interpretación en el estudio con iluminación preparada y te entregamos el video editado tanto en formato horizontal (YouTube) como en formato vertical (Reels y TikTok), además de fotos para tu portada.',
  },
  {
    id: 4,
    question: '¿Puedo pedir correcciones una vez que me envían la mezcla?',
    answer: 'Por supuesto. Una vez que te mando la primera versión mezclada, la escuchás tranquilo y hacemos los ajustes que hagan falta hasta que quedes conforme con el resultado.',
  },
  {
    id: 5,
    question: '¿Cuánto demora la entrega final del tema?',
    answer: 'Generalmente entre 5 y 10 días hábiles después de grabar las voces ya tenés tu canción mezclada y masterizada en máxima calidad (WAV y MP3) lista para subir a las plataformas.',
  },
];

export const EQUIPMENT: EquipmentItem[] = [
  {
    id: 1,
    title: ' EQUIPAMIENTO PROFESIONAL',
    description: 'Micrófonos, preamplificadores y monitoreo pensados para lograr una captura vocal limpia, cálida y definida.',
    icon: 'settings',
  },
  {
    id: 2,
    title: 'ACÚSTICA Y COMODIDAD',
    description: 'Un ambiente tratado acústicamente y relajado en La Plata para que puedas concentrarte únicamente en interpretar tu canción.',
    icon: 'ear',
  },
  {
    id: 3,
    title: 'AMBIENTACIÓN Y VIDEO',
    description: 'Iluminación LED adaptable para crear el clima ideal durante tu grabación y filmar contenido visual de calidad.',
    icon: 'light',
  },
];