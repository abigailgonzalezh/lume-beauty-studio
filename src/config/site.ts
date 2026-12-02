export const siteConfig = {
  name: "Lumé Beauty Studio",

  shortName: "Lumé",

  tagline: "Tu belleza, tu esencia.",

  description:
    "Un espacio creado para realzar tu belleza natural y brindarte una experiencia de cuidado personal.",

  isDemo: true,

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
