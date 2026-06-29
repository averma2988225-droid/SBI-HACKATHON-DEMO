export const speakers = [
  { name: "Berch Kotogian", country: "UY", talk: "El Valor Del Logo Y El Minimalismo Emocional" },
  { name: "Lucía Colombo", country: "ESP", talk: "La Dirección De Arte Como Creadora De Mundos" },
  { name: "++hellohello", country: "UY", talk: "Diseñar Lo Que Conecta" },
  { name: "Cyla Costa", country: "BR", talk: "Letras Con Acento" },
  { name: "Maia Frid", country: "AR", talk: "Fashion Dreaming" },
  { name: "Fermín Guerrero", country: "UY", talk: "Fuerte: Tipografías Únicas Para Proyectos Únicos" },
  { name: "Iván Futura", country: "MX", talk: "Las Notas Que No Alcancé" },
  { name: "Estudio Dodds", country: "AR", talk: "Prácticas Entre El Habitar Y El Proyecto" },
  { name: "Ficciones Futuras", country: "AR", talk: "No Todo Está Perdido: Ficción Como Crítica" },
  { name: "Pupila Studio", country: "CR", talk: "No Se Gana, Pero Se Goza" },
  { name: "Cuchara Food Design", country: "UY", talk: "El Diseño Se Come" },
  { name: "Forma Podcast", country: "AR", talk: "Superlocal X Forma: Gráfica Latina" },
];

export interface ScheduleEvent {
  name: string;
  time: string;
  speaker: string;
  venue: string;
}

export interface ScheduleDay {
  date: string;
  events: ScheduleEvent[];
}

export const schedule: ScheduleDay[] = [
  {
    date: "13-10",
    events: [
      { name: "Estrategia De Marca Para Diseñadores", time: "16:00", speaker: "Proyectario (UY-ESP)", venue: "Magma Futura / Online" },
      { name: "Brindis De Apertura", time: "18:00", speaker: "Superlocal", venue: "Evento Por Invitación" },
    ],
  },
  {
    date: "14-10",
    events: [
      { name: "Laboratorio Cromático: Exploración Creativa Con Tintes Botánicos", time: "10:00", speaker: "Floralla (UY)", venue: "La Hoguera" },
      { name: "Flores Inéditas: Un Ramo De Identidades", time: "10:00", speaker: "Estudio Redondo (UY)", venue: "Sagrado Estudio" },
      { name: "ALU. Aluminio, 100% Reciclable, Siempre", time: "14:00", speaker: "HMOZ (UY)", venue: "MuMi" },
      { name: "Fashion Dreaming", time: "16:00", speaker: "Maia Frid (AR)", venue: "Magma Futura" },
      { name: "El Valor Del Logo Y El Minimalismo Emocional", time: "16:00", speaker: "Berch Kotogian (UY)", venue: "La Hoguera" },
      { name: "Storytelling Y Data", time: "16:00", speaker: "Valentina Priore Y Paula Lago (UY)", venue: "Hungry Art" },
    ],
  },
  {
    date: "15-10",
    events: [
      { name: "Fast Fiction (O Cómo Crear El Futuro En 3 Días)", time: "10:00", speaker: "Ficciones Futuras (AR)", venue: "La Hoguera" },
      { name: "Prácticas Entre El Habitar Y El Proyecto", time: "15:00", speaker: "Estudio Dodds (AR)", venue: "MuMi" },
      { name: "No Todo Está Perdido: Ficción Como Crítica", time: "16:00", speaker: "Ficciones Futuras (AR)", venue: "MuMi" },
      { name: "Diseño Y Políticas Publicas", time: "17:00", speaker: "Mesa De Debate I", venue: "MuMi" },
      { name: "Diseñar Lo Que Conecta", time: "18:00", speaker: "++hellohello (UY)", venue: "MuMi" },
      { name: "Sostenibilidad", time: "19:00", speaker: "Mesa De Debate II", venue: "MuMi" },
      { name: "No Se Gana, Pero Se Goza", time: "20:00", speaker: "Pupila Studio (CR)", venue: "MuMi" },
      { name: "Letras Con Acento", time: "21:00", speaker: "Cyla Costa (BR)", venue: "MuMi" },
    ],
  },
  {
    date: "18-10",
    events: [
      { name: "Apertura", time: "12:00", speaker: "Apertura", venue: "MuMi" },
      { name: "El Diseño Se Come", time: "13:00", speaker: "Cuchara Food Design (UY)", venue: "MuMi" },
      { name: "La Dirección De Arte Como Creadora De Mundos", time: "14:00", speaker: "Lucía Colombo (ESP)", venue: "MuMi" },
      { name: "Cualquier Distorción Editorial Es Intencional", time: "15:00", speaker: "Diseño Y Creatividad (AR)", venue: "MuMi" },
      { name: "Superlocal X Forma: Gráfica Latina", time: "16:00", speaker: "Forma Podcast (AR)", venue: "MuMi" },
    ],
  },
  {
    date: "19-10",
    events: [
      { name: "El Diseño Como Respuesta A La Entropía Urbana", time: "17:00", speaker: "José Luis Infanzón (UY-ESP)", venue: "MuMi" },
      { name: "Visión Imposible WIP", time: "18:00", speaker: "Mariale Ariceta (UY)", venue: "MuMi" },
      { name: "Diseño E Identidad", time: "19:00", speaker: "Mesa De Debate III", venue: "MuMi" },
      { name: "Fuerte: Tipografías Únicas Para Proyectos Únicos", time: "20:00", speaker: "Fermín Guerrero (UY)", venue: "MuMi" },
      { name: "Las Notas Que No Alcancé", time: "21:00", speaker: "Iván Futura (MX)", venue: "MuMi" },
      { name: "Cierre Festival", time: "22:00", speaker: "Cierre", venue: "MuMi" },
    ],
  },
];

export const sponsorsTier1 = [
  "fad",
  "Elisava",
  "magma",
  "UCU",
  "Hoguera",
  "Compost Ciudadano",
];

export const sponsorsTier2 = [
  "Ministerio de Educación y Cultura",
  "++ hellohello",
  "DTF Uruguay",
  "Reset",
  "Rooster Vermouth",
];

export const socialLinks = [
  { name: "LinkedIn", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "YouTube", href: "#" },
];

export const pressLinks = [
  { name: "Magazine Uy", href: "#" },
  { name: "La Diaria", href: "#" },
  { name: "Cuchara x Revista Materia", href: "#" },
  { name: "Rompe, Paga", href: "#" },
  { name: "El Living", href: "#" },
  { name: "SPRLCL", href: "#" },
];

export const bidPartners = [
  "di_mad",
  "Madrid",
];

export const organizadores = [
  "Embajada de España en Uruguay",
  "aecid",
  "Cooperación Española",
  "Centro de Diseño",
  "FADU UDELAR",
  "Universidad de la República",
];
