/**
 * CONFIGURACIÓN DE LA INVITACIÓN
 * 
 * Edita este archivo para personalizar todos los datos del evento.
 * No necesitas modificar los componentes, solo cambia los valores aquí.
 */

export interface InvitacionConfig {
  // Información principal
  honoreeName: string;
  eventTitle: string;
  eventDateTime: string; // Formato ISO: "2025-06-15T18:00:00"
  rsvpDeadlineDateTime: string; // Fecha límite para confirmar asistencia: "2025-12-10T23:59:59"
  eventLocationName: string;
  eventAddress: string;

  // Google Maps
  googleMapsEmbedUrl: string; // URL del iframe embed de Google Maps
  googleMapsPlaceUrl: string; // URL para abrir en Google Maps app/web

  // Código de vestimenta
  dressCodeTitle: string;
  dressCodeDescription: string;
  dressCodeImagePath: string; // Ruta relativa desde /public

  // Música de fondo
  musicUrl: string; // Ruta relativa desde /public/audio

  // Agradecimientos
  acknowledgementsTitle: string;
  acknowledgements: string[];

  // Mensaje de Unión (Sección Editorial)
  unionMessage: string;

  // Texto ancla emocional (frase central que toca el corazón)
  emotionalAnchorText?: string;

  // Iniciales de la pareja (presencia humana)
  coupleInitials?: string; // Ejemplo: "F & M"

  // Timeline moments - Para la experiencia celestial única
  timelineMoments?: {
    ella: Array<{
      year: string;
      caption: string;
      image: string;
      category?: 'journey' | 'achievement' | 'special';
      quote?: string;
    }>;
    el: Array<{
      year: string;
      caption: string;
      image: string;
      category?: 'journey' | 'achievement' | 'special';
      quote?: string;
    }>;
    union: Array<{
      year: string;
      caption: string;
      image: string;
      quote?: string;
    }>;
  };

  // Historia de la pareja (Capítulos interactivos)
  storyChapters?: Array<{
    title: string;
    subtitle: string;
    content: string;
    icon: 'beginning' | 'journey' | 'challenges' | 'love';
    images?: string[]; // Rutas a imágenes para el carrusel
  }>;

  // Agradecimientos especiales con marcos de texto profesionales
  specialAcknowledgements?: Array<{
    text: string;
  }>;

  // Colores personalizados (opcional, usa los del tailwind.config si no especificas)
  primaryColor?: string;
  accentColor?: string;

  // Mensajes
  countdownExpiredMessage: string;
  rsvpSuccessMessage: string;

  // Número destacado (año, número especial, etc.)
  featuredNumber: string;
}

export const invitacionConfig: InvitacionConfig = {
  // ============================================
  // EDITA ESTOS VALORES PARA PERSONALIZAR
  // ============================================

  honoreeName: "Fatima Cubells Gomez",
  eventTitle: "Acto de Colación",
  eventDateTime: "2025-12-13T20:00:00", // Cambia la fecha y hora aquí
  rsvpDeadlineDateTime: "2025-12-10T23:59:59", // Fecha límite para confirmar asistencia
  eventLocationName: "Club Primero de Enero",
  eventAddress: "Av. Coronel Alfredo Ramos, San Juan Btta.",
  //<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1499.0744531309426!2d-57.15338888196659!3d-26.667046439071715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945bcce6e2cf2809%3A0xdc6fa792c91e615e!2sClub%20Primero%20De%20Enero!5e0!3m2!1sen!2spy!4v1764269234707!5m2!1sen!2spy
  // " width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1499.0744531309426!2d-57.15338888196659!3d-26.667046439071715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945bcce6e2cf2809%3A0xdc6fa792c91e615e!2sClub%20Primero%20De%20Enero!5e0!3m2!1sen!2spy!4v1764269234707!5m2!1sen!2spy",
  googleMapsPlaceUrl: "https://maps.app.goo.gl/vhrvUSQ7fGAQ5PAa9",

  dressCodeTitle: "Código de Vestimenta",
  dressCodeDescription: "Formal elegante. Colores pastel sugeridos. Evitar jeans y zapatos deportivos. Preferimos vestidos largos o trajes formales.",
  dressCodeImagePath: "/dresscode.png", // Coloca tu imagen en /public/dresscode.png

  musicUrl: "/audio/ambient.mp3", // Coloca tu archivo de música en /public/audio/ambient.mp3

  acknowledgementsTitle: "Agradecimientos",
  acknowledgements: [
    "Agradecemos profundamente a todos los que han sido parte de este camino.",
    "Gracias a nuestra familia por su apoyo incondicional.",
    "A nuestros amigos y compañeros por acompañarnos en cada paso.",
  ],

  unionMessage: "Con la bendición de nuestras familias\ntenemos el honor de invitarlos...",

  // Texto ancla emocional - LA FRASE QUE TOCA EL CORAZÓN
  emotionalAnchorText: "No fue casualidad. Fue elección.",

  // Iniciales de la pareja - Presencia humana
  coupleInitials: "F & M",

  // Timeline moments - Experiencia celestial única
  timelineMoments: {
    ella: [
      { year: "2018", caption: "Nuevos horizontes", image: "/photos/special1.jpg", category: "journey", quote: "Cada paso me acercaba a ti..." },
      { year: "2019", caption: "Creciendo", image: "/photos/family1.jpg", category: "achievement", quote: "Aprendiendo a ser quien soy" },
      { year: "2020", caption: "Descubriendo", image: "/photos/friends1.jpg", category: "special", quote: "La vida me preparaba para nuestro encuentro" },
    ],
    el: [
      { year: "2018", caption: "Nuevos caminos", image: "/photos/special3.jpg", category: "journey", quote: "Sin saber que te estaba buscando..." },
      { year: "2019", caption: "Avanzando", image: "/photos/family2.jpg", category: "achievement", quote: "Construyendo mi historia" },
      { year: "2020", caption: "Explorando", image: "/photos/friends2.jpg", category: "special", quote: "El destino tejía nuestros caminos" },
    ],
    union: [
      { year: "2021", caption: "Nos encontramos", image: "/photos/special2.jpg", quote: "Y todo cobró sentido" },
      { year: "2022", caption: "Juntos", image: "/photos/special4.jpg", quote: "Escribiendo nuestra historia" },
      { year: "2024", caption: "Para siempre", image: "/photos/special5.jpg", quote: "El comienzo de nuestra eternidad" },
    ],
  },

  // Historia de la pareja (Capítulos interactivos)
  storyChapters: [
    {
      title: "El Comienzo",
      subtitle: "Donde todo empezó",
      content: "Cada gran historia tiene un comienzo mágico. La nuestra comenzó en un momento inesperado, cuando nuestros caminos se cruzaron y supimos que algo especial estaba por comenzar. Fue el inicio de una aventura que cambiaría nuestras vidas para siempre.",
      icon: 'beginning' as const,
      images: [
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800',
        'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
        'https://images.unsplash.com/photo-1529634597217-09e7a7e0f4b0?w=800'
      ]
    },
    {
      title: "El Camino",
      subtitle: "Juntos paso a paso",
      content: "Hemos recorrido un camino lleno de momentos inolvidables. Cada experiencia compartida, cada risa, cada sueño cumplido nos ha unido más. Este viaje nos ha enseñado el valor de caminar juntos, apoyándonos mutuamente en cada paso del camino.",
      icon: 'journey' as const,
      images: [
        'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800',
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800'
      ]
    },
    {
      title: "Los Desafíos",
      subtitle: "Superando juntos",
      content: "No todo ha sido fácil, pero cada desafío nos ha fortalecido. Hemos aprendido que el amor verdadero no se trata de evitar las tormentas, sino de aprender a bailar bajo la lluvia. Juntos hemos superado obstáculos que nos han hecho más fuertes y más unidos.",
      icon: 'challenges' as const,
      images: [
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800',
        'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800'
      ]
    },
    {
      title: "El Amor",
      subtitle: "Lo que nos une",
      content: "El amor que compartimos es el hilo dorado que une todos los capítulos de nuestra historia. Es la razón por la que estamos aquí hoy, celebrando con ustedes. Un amor que crece cada día, que nos inspira a ser mejores y que nos llena de gratitud por este viaje compartido.",
      icon: 'love' as const,
      images: [
        'https://images.unsplash.com/photo-1525258437537-a5c86e8e9e1f?w=800',
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800',
        'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=800'
      ]
    }
  ],

  // Agradecimientos especiales con marcos de texto profesionales y modernos
  specialAcknowledgements: [
    {
      text: "A mi familia, por ser mi pilar y mi inspiración en cada paso de este camino. Sin ustedes, este logro no sería posible.",
    },
    {
      text: "A mis amigos y compañeros, por acompañarme en los momentos más importantes y hacer de esta experiencia algo inolvidable.",
    },
    {
      text: "A todos los que han creído en mí y me han apoyado. Este momento es también suyo, porque juntos lo hemos logrado.",
    },
  ],

  countdownExpiredMessage: "¡El gran día ha llegado!",
  rsvpSuccessMessage: "¡Gracias por confirmar tu asistencia! Te esperamos con mucha ilusión.",

  featuredNumber: "2025", // Puede ser el año, un número especial, etc.
};

