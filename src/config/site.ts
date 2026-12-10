export const siteConfig = {
  name: "Lumé Beauty Studio",

  shortName: "Lumé",

  tagline: "Tu belleza, tu esencia.",

  description:
    "Un espacio creado para realzar tu belleza natural y brindarte una experiencia de cuidado personal.",

  isDemo: true,

  hero: {
  eyebrow: "Belleza & bienestar",
  title: "Tu belleza,",
  highlightedTitle: "tu esencia.",
  description:
    "Un espacio creado para realzar tu belleza natural y brindarte una experiencia de cuidado personal, diseñada especialmente para ti.",

  image: {
    src: "/images/hero/salon-interior.webp",
    alt: "Interior elegante de un estudio de belleza con decoración en tonos naturales",
  },

  primaryAction: {
    label: "Reservar cita",
    href: "#contacto",
  },

  secondaryAction: {
    label: "Explorar servicios",
    href: "#servicios",
  },

  highlights: [
    "Atención personalizada",
    "Calidad y cuidado",
    "Tu momento de bienestar",
  ],
},

about: {
  eyebrow: "Nuestra esencia",

  title: "Más que belleza,",

  highlightedTitle: "una experiencia.",

  paragraphs: [
    "Creemos que el cuidado personal es una forma de conectar contigo misma. En Lumé Beauty Studio queremos ofrecerte un espacio donde puedas desconectarte de la rutina y dedicarte un momento especial.",

    "Nuestra filosofía se basa en la atención personalizada, el cuidado en cada detalle y el respeto por tu belleza natural. Queremos que cada visita sea una experiencia de tranquilidad y bienestar.",
  ],

  image: {
    src: "/images/about/studio-interior.webp",
    alt: "Interior de un estudio de belleza con decoración elegante en tonos cálidos y naturales",
  },

  imageCaption: "Cada detalle importa.",

  values: [
    {
      id: "personalized-care",
      title: "Atención personalizada",
      description:
        "Cada experiencia se adapta a tus necesidades y preferencias.",
    },
    {
      id: "attention-to-detail",
      title: "Cuidado en cada detalle",
      description:
        "Una filosofía enfocada en la calidad y el cuidado personal.",
    },
    {
      id: "wellness",
      title: "Un espacio para tu bienestar",
      description:
        "Un ambiente pensado para disfrutar de un momento dedicado a ti.",
    },
  ],

  action: {
    label: "Reserva tu momento",
    href: "#contacto",
  },
},

  contact: {
    phone: "",
    whatsapp: "",
    email: "",
    address: "Villahermosa, Tabasco, México",
  },

  socialMedia: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },

  businessHours: {
    weekdays: "Lunes a viernes: 9:00 AM - 7:00 PM",
    saturday: "Sábado: 9:00 AM - 5:00 PM",
    sunday: "Domingo: Cerrado",
  },

  booking: {
  timeZone: "America/Mexico_City",

  eyebrow: "Reserva tu momento",

  title: "Tu próximo momento",

  highlightedTitle: "empieza aquí.",

  description:
    "Regálate un espacio para conectar contigo. Selecciona tu servicio favorito y prepara tu próxima visita.",

  formTitle: "Solicita tu cita",

  formDescription:
    "Completa los siguientes datos para preparar tu solicitud de reservación.",

  timePreferences: [
    {
      value: "any",
      label: "Cualquier horario",
    },
    {
      value: "morning",
      label: "Por la mañana",
    },
    {
      value: "afternoon",
      label: "Por la tarde",
    },
  ],

  confirmationNote:
    "La fecha y el horario solicitados están sujetos a confirmación de disponibilidad.",

  whatsappMessage:
    "¡Hola! Me gustaría solicitar una cita en Lumé Beauty Studio.",
},

whatsapp: {
  enabled: true,

  floatingButton: true,

  defaultMessage:
    "¡Hola! Me gustaría recibir información sobre los servicios de Lumé Beauty Studio.",

  floatingButtonLabel:
    "Contactar por WhatsApp",
},

footer: {
  navigationTitle: "Explora",

  contactTitle: "Visítanos",

  copyright: "Todos los derechos reservados.",

  copyrightYear: 2026,

  demoDisclaimer:
    "Sitio web de demostración comercial. Lumé Beauty Studio es un negocio ficticio.",

  privacy: {
    label: "Aviso de privacidad",
    href: "/aviso-de-privacidad",
  },

  developer: {
    enabled: true,
    label: "Diseño y desarrollo web",
    name: "Abigail González",
    href: "",
  },
},

  navigation: [
    {
      label: "Inicio",
      href: "#inicio",
    },
    {
      label: "Servicios",
      href: "#servicios",
    },
    {
      label: "Nosotros",
      href: "#nosotros",
    },
    {
      label: "Galería",
      href: "#galeria",
    },
    {
      label: "Contacto",
      href: "#contacto",
    },
  ],
} as const;
