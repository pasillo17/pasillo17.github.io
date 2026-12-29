import { Artist, Release, Service, FAQItem, EquipmentItem, Course, Testimonial } from './types';
import vocalImg from './src/assets/images/service_basic_vocal_1795771142885.jpg';
import prodImg from './src/assets/images/service_standard_prod_1795771144224.jpg';
import visualImg from './src/assets/images/service_premium_visual_1795771144387.jpg';
import masterImg from './src/assets/images/service_deluxe_master_1795771143477.jpg';
import pasillo17LogoImg from './src/assets/images/logo_pasillo17.png';
import alejoKarimImg from './src/assets/images/alejo_karim.jpg';
import artistPerroPrimoImg from './src/assets/images/artist_perro_primo.jpg';
import artistLganteImg from './src/assets/images/artist_lgante.jpg';
import artistDoblePImg from './src/assets/images/artist_doble_p.png';
import artistRozeImg from './src/assets/images/artist_roze.jpg';
import relFourPoloImg from './src/assets/images/rel_four_polo.jpg';
import relMalditoImg from './src/assets/images/rel_maldito_visionario.jpg';
import relSponsorImg from './src/assets/images/rel_sponsor.jpg';
import relCuandoImg from './src/assets/images/rel_cuando_te_sientas_sola.jpg';
import relAChillarImg from './src/assets/images/rel_a_chillar.jpg';
import relAmorFallidoImg from './src/assets/images/rel_amor_fallido.jpg';
import relNikaImg from './src/assets/images/rel_nika.jpg';
import relFacultadImg from './src/assets/images/rel_facultad.jpg';
import relLaLluviaImg from './src/assets/images/rel_la_lluvia.jpg';
import relPerdidoImg from './src/assets/images/rel_perdido_en_alcohol.jpg';
import relLoProfundoImg from './src/assets/images/rel_lo_profundo.jpg';

export const PASILLO17_LOGO = pasillo17LogoImg;
export const ALEJO_PHOTO = alejoKarimImg;

export const SERVICE_IMAGES: Record<string, string> = {
  basic: vocalImg,
  standard: prodImg,
  premium: visualImg,
  deluxe: masterImg,
};

export const COURSES: Course[] = [
  {
    id: 1,
    title: 'CÓMO GRABARTE CORRECTAMENTE',
    description: 'Aprendé las técnicas esenciales para capturar voces limpias y definidas desde tu home studio.',
    price: '$15.000',
    image: vocalImg,
    features: ['Configuración de micrófono', 'Acústica básica', 'Niveles de ganancia', 'Tips de interpretación', 'Cadena de voces en Ableton y FL Studio'],
    ctaLink: '#',
  },
  {
    id: 2,
    title: 'BEATMAKING DESDE CERO',
    description: 'Cómo armar instrumentales con peso y claridad. Desde la idea inicial hasta el beat listo para grabar.',
    price: '$20.000',
    image: prodImg,
    features: ['Estructura de beats', 'Selección de sonidos', 'Drum patterns', 'Melodías y arreglos'],
    ctaLink: '#',
  },
  {
    id: 3,
    title: 'LANZAMIENTO DIGITAL',
    description: 'Guía práctica para subir tu música a Spotify, Apple Music y todas las plataformas sin trabas.',
    price: '$12.000',
    image: visualImg,
    features: ['Distribuidoras digitales', 'Fechas de lanzamiento', 'Pitch a playlists', 'Material para redes'],
    ctaLink: '#',
  },
  {
    id: 4,
    title: 'REGISTRO EN SADAIC',
    description: 'Protegé tus derechos de autor y organizá tus registros paso a paso de forma clara.',
    price: '$10.000',
    image: masterImg,
    features: ['Formularios necesarios', 'Trámites online', 'Cobro de regalías', 'Derechos de autor'],
    ctaLink: '#',
  },
];

export const ARTISTS: Artist[] = [
  {
    id: 1,
    name: 'PERRO PRIMO',
    image: artistPerroPrimoImg,
    role: 'RKT · Cumbia 420',
    highlight: 'Producción en "Nika" & "Sponsor"',
    streams: 'RKT · Cumbia 420',
  },
  {
    id: 2,
    name: 'L-GANTE',
    image: artistLganteImg,
    role: 'Cumbia 420 · Urbano',
    highlight: 'Colaboraciones & Sesiones',
    streams: 'Cumbia 420 · Urbano',
  },
  {
    id: 3,
    name: 'DOBLE P',
    image: artistDoblePImg,
    role: 'RKT · Urbano',
    highlight: 'Producción & Sesiones',
    streams: 'RKT · Urbano',
  },
  {
    id: 4,
    name: 'ROZE',
    image: artistRozeImg,
    role: 'Urbano · Cumbia',
    highlight: '"Perdido en Alcohol" ft. 18 Kilates',
    streams: 'Urbano · Cumbia',
  },
];

export const RELEASES: Release[] = [
  {
    id: 1,
    title: 'FOUR POLO SESSION #1',
    artist: 'DsD',
    image: relFourPoloImg,
    link: 'https://youtu.be/KyTDV8blbwA?si=30y6AjfaW3YvjZUj&t=43',
    color: '#0066FF',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/bvmcdkzcxcn51dl3w7g1y/Opacalas.mp3?rlkey=41p7m93tr7fuhtsp6fy84zcqr',
    streams: 'Session En Vivo',
    tag: 'Session En Vivo',
  },
  {
    id: 2,
    title: 'MALDITO VISIONARIO',
    artist: 'ELESEJOTA',
    image: relMalditoImg,
    link: 'https://youtu.be/PSZP9V_f-M0?si=LmO8oSnN7vyjiRLT&t=5',
    color: '#3B82F6',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/ilbsne2z7bf688ueyd2u7/Maldito-Visionario.mp3?rlkey=4jdoad331jg9yn6iuiq0y5yl7',
    streams: 'Producción Completa',
    tag: 'Trap / Urbano',
  },
  {
    id: 3,
    title: 'SPONSOR',
    artist: 'PERRO PRIMO',
    image: relSponsorImg,
    link: 'https://youtu.be/LOIeIhnaTNA?si=DRbI446wur2WpL4Q',
    color: '#FFFFFF',
    audio: 'https://dl.dropboxusercontent.com//scl/fi/vy2fky9ehoawopijex3hd/Sponsor-Chica-Bandida.mp3?rlkey=sv5taso707nrrmw9q9kvjon2f',
    streams: 'RKT 420',
    tag: 'RKT 420',
  },
  {
    id: 4,
    title: 'CUANDO TE SIENTAS SOLA',
    artist: 'FRAN23',
    image: relCuandoImg,
    link: 'https://www.youtube.com/watch?v=f3vcl7wrAhU',
    color: '#FACC15',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/10vdnlmxybomm9etr1uwi/Cuando-te-sientas-sola.mp3?rlkey=2n9bt0cs1r4qbf2p1gq5eqznf',
    streams: 'Single Oficial',
    tag: 'Reggaeton',
  },
  {
    id: 11,
    title: 'A CHILLAR A OTRA PARTE REMIX',
    artist: 'EL TECLA X BANDIDO X SANTIAGO CAÑETE',
    image: relAChillarImg,
    link: 'https://youtu.be/OkMbl-L3_6Y?si=rvAnXXMNU1y2qBYa',
    color: '#3B82F6',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/vdo139v0qu0kljcn4c0dj/El-Tecla-BANDIDO-Santiago-Ca-ete-ft-JCKC-A-Chillar-a-Otra-Parte-Remix-Video-Oficial.mp3?rlkey=41xmnlpa7oky80x3lg7m7ey9d',
    streams: 'Cumbia / Remix',
    tag: 'Cumbia / Remix',
  },
  {
    id: 5,
    title: 'AMOR FALLIDO',
    artist: 'FRAN23 X RAMA VELAZQUEZ',
    image: relAmorFallidoImg,
    link: 'https://www.youtube.com/watch?v=oBjOarVGh1Y',
    color: '#60A5FA',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/ymwatpdloqywdlfpg2q8s/AMOR-FALLIDO-Fran23-ft-Rama-velazquez.mp3?rlkey=somx0x5e6fvnr5c0mvpbk2zxh',
    streams: 'Colaboración',
    tag: 'Melódico',
  },
  {
    id: 6,
    title: 'NIKA',
    artist: 'PERRO PRIMO',
    image: relNikaImg,
    link: 'https://youtu.be/LOIeIhnaTNA?si=TvTj6L0WfnNmbIjk',
    color: '#0066FF',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/o9y6eg4k58cbdg2vle76p/Perro-Primo-DT.Bilardo-Karim-ABL-NiKA-Video-Oficial-RKT-420.mp3?rlkey=fb8lmdkf4obt1g6k5zdv59nnx',
    streams: 'ft. DT.Bilardo & Karim ABL',
    tag: 'ft. DT.Bilardo & Karim ABL',
  },
  {
    id: 7,
    title: 'FACULTAD',
    artist: 'ALMAX X ROGGERO ALEX X VILL MENEDO',
    image: relFacultadImg,
    link: 'https://www.youtube.com/watch?v=sPaxiGz3Je0',
    color: '#0066FF',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/icot74ro8ju33gbbtwd93/ALMAX-Roggero-Alex-Vill-Menedo-Facultad.mp3?rlkey=ummf3idsen2bjqmhwen1kzu24',
    streams: 'Producción',
    tag: 'Urbano',
  },
  {
    id: 8,
    title: 'LA LLUVIA',
    artist: 'DIAVLERO',
    image: relLaLluviaImg,
    link: '#',
    color: '#3B82F6',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/vncl2fsxjzj0vx3dmlekx/La-Lluvia.mp3?rlkey=z5zhzxvu5vxeacweeot68a820',
    streams: 'Single',
    tag: 'Single',
  },
  {
    id: 9,
    title: 'PERDIDO EN ALCOHOL',
    artist: '18 KILATES X ROZE',
    image: relPerdidoImg,
    link: 'https://youtu.be/9DllhYE6Lz4?si=eGDvOlot_0GlQx4C',
    color: '#FFFFFF',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/2ub20wu81e62zmbtjmivg/18-Kilates-X-Roze-Perdido-en-Alcohol-prod.-JCKC-Video-Oficial.mp3?rlkey=u7sd8kq5z6hkruumb763i4fjt',
    streams: 'Cumbia',
    tag: 'Cumbia',
  },
  {
    id: 10,
    title: 'LO PROFUNDO DEL DESEO',
    artist: 'GARÇA',
    image: relLoProfundoImg,
    link: 'https://open.spotify.com/intl-es/track/2E4brvUocf0PROT7CdDLN3?si=689fc80036a4403c',
    color: '#D1D5DB',
    audio: 'https://dl.dropboxusercontent.com/scl/fi/zxmduth41raug3tts8oyq/Gar-a-Lo-Profundo-Del-Deseo-Master-44-24.mp3?rlkey=6jwtur0ggibruf76k7rulo7uq',
    streams: 'Master 44/24',
    tag: 'Master 44/24',
  },
];

export const SERVICES: Service[] = [
  {
    id: 'basic',
    title: 'BÁSICO',
    subtitle: 'Ideal si ya tenés la pista y querés grabar y mezclar tus voces con sonido de estudio',
    price: '$77.000',
    priceUnit: '2 h de sesión',
    ctaText: 'Reservar Básico',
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
    subtitle: 'Tu canción producida desde cero, trabajando juntos cada detalle del beat y las voces',
    price: '$180.000',
    priceUnit: '4 h de sesión',
    ctaText: 'Reservar Estándar',
    recommended: true,
    icon: 'waveform',
    idealFor: 'Para venir con una idea o letra y armar la instrumental y las voces de cero en el estudio.',
    installments: 'Hasta 2 pagos sin interés de $90.000',
    deliveryTime: '50% al reservar y 50% al entregar',
    features: [
      'Beat Personalizado desde cero (opción de exclusividad)',
      '4 Horas de Grabación + Guía y Dirección Vocal',
      'Producción de arreglos, cortes y coros',
      'Mezcla Completa por pistas + Mastering Final',
      'Entrega de Stems y pista para cantar en vivo',
    ],
  },
  {
    id: 'deluxe',
    title: 'DELUXE',
    subtitle: 'Producción integral de audio y videoclip para proyectos armados a medida',
    price: 'Consultar',
    priceUnit: 'Proyecto integral',
    ctaText: 'Consultar Deluxe',
    icon: 'crown',
    idealFor: 'Trabajo conjunto de producción musical, mastering junto a DT.Bilardo y realización audiovisual completa.',
    installments: 'Presupuesto armado según tu proyecto',
    deliveryTime: 'Planificación integral de lanzamiento',
    features: [
      'Producción Musical Completa en Pasillo17',
      'Mastering Oficial por DT.Bilardo',
      'Videoclip Oficial junto a @FourPolo',
      'Material de difusión para redes (Reels y TikTok)',
      'Acompañamiento en lanzamiento y distribución',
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
    avatar: relCuandoImg,
  },
  {
    id: 2,
    artist: 'ELESEJOTA',
    track: 'Maldito Visionario',
    quote: 'Fuimos con una idea y armamos el tema de cero. Además de cómo sonó el master final, el trato en cada sesión hizo que todo fluyera súper natural.',
    metric: 'Producción Completa',
    planUsed: 'Plan Estándar',
    avatar: relMalditoImg,
  },
  {
    id: 3,
    artist: 'DsD',
    track: 'Four Polo Session #1',
    quote: 'Se nota mucho la dedicación que le pone a los detalles de la mezcla y los arreglos del beat. Siempre predispuesto a escuchar lo que buscás como artista.',
    metric: 'Session en Estudio',
    planUsed: 'Producción Completa',
    avatar: relFourPoloImg,
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: '¿Cómo funcionan los 2 pagos sin interés en el Plan Estándar ($180.000)?',
    answer: 'Para que sea más accesible, podés señar tu sesión con el 50% al momento de reservar la fecha ($90.000) y abonar el 50% restante una vez que terminamos el trabajo.',
  },
  {
    id: 2,
    question: 'Es mi primera vez pisando un estudio, ¿me van guiando?',
    answer: 'Sí, quedate tranquilo. La idea es que te sientas como en casa: vamos probando tomas sin apuro y te voy acompañando con sugerencias de melodías, entonación y tiempos para que disfrutes la sesión.',
  },
  {
    id: 3,
    question: '¿Qué diferencia hay entre el Plan Básico ($77.000) y el Estándar ($180.000)?',
    answer: 'En el Básico venís con tu pista lista y nos enfocamos en grabar tus voces, afinarlas, mezclarlas y masterizar el tema. En el Estándar producimos la instrumental personalizada desde cero junto con las voces, arreglos, mezcla por pistas y stems.',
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
    title: 'Equipamiento profesional',
    description: 'Micrófonos, preamplificadores y monitoreo pensados para lograr una captura vocal limpia, cálida y definida.',
    icon: 'settings',
  },
  {
    id: 2,
    title: 'Acústica y comodidad',
    description: 'Un ambiente tratado acústicamente y relajado en La Plata para que puedas concentrarte únicamente en interpretar tu canción.',
    icon: 'ear',
  },
  {
    id: 3,
    title: 'Ambientación y video',
    description: 'Iluminación LED adaptable para crear el clima ideal durante tu grabación y filmar material visual si tu proyecto lo requiere.',
    icon: 'light',
  },
];