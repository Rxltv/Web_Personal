export interface Role {
  label: string;
  color: string;
}

export interface SocialConnection {
  platform: string;
  username: string;
  url: string;
  icon: 'youtube' | 'github' | 'linkedin' | 'instagram';
}

export interface Project {
  title: string;
  description: string;
  shortDesc: string;
  url: string;
  tags: string[];
  image: string | null;
}

export interface Education {
  institution: string;
  abbreviation: string;
  program: string;
  status: string;
  location?: string;
}

export interface Experience {
  role: string;
  institution: string;
  date: string;
  modality?: string;
  description: string;
}

export interface Certificate {
  title: string;
  entity: string;
  url?: string;
  image: string | null;
}

// ─── Data ───────────────────────────────────────────────────────────

export const PROFILE = {
  name: 'Nicolas Vilca Salcedo',
  displayName: 'Gateux',
  username: 'rxltv',
  pronouns: 'Ella/Elle',
  bio: 'Estudiante de Matemática y docente',
  presentation: `Estudiante de Matemática en la Universidad Nacional Mayor de San Marcos y docente con experiencia en la enseñanza de matemática a estudiantes de secundaria y nivel universitario. Desarrollo clases, materiales y prácticas orientadas a explicar conceptos de manera clara y reforzar el aprendizaje.`,
  avatar: '/images/profile/perfil.webp',
  banner: '/images/profile/banner.webm',
} as const;

export const ROLE_COLORS: Record<string, string> = {
  '@LaTeX': '#7dd3fc',
  '@Matemática': '#c084fc',
  '@Docencia': '#fbbf24',
  '@Filmora': '#34d399',
};

export const ROLES: Role[] = [
  { label: '@LaTeX', color: '#7dd3fc' },
  { label: '@Matemática', color: '#c084fc' },
  { label: '@Docencia', color: '#fbbf24' },
  { label: '@Filmora', color: '#34d399' },
];

export const SOCIAL_CONNECTIONS: SocialConnection[] = [
  {
    platform: 'YouTube',
    username: '@gateoux',
    url: 'https://www.youtube.com/@gateoux',
    icon: 'youtube',
  },
  {
    platform: 'GitHub',
    username: 'Rxltv',
    url: 'https://github.com/Rxltv',
    icon: 'github',
  },
  {
    platform: 'LinkedIn',
    username: 'rxltv',
    url: 'https://www.linkedin.com/in/rxltv',
    icon: 'linkedin',
  },
  {
    platform: 'Instagram',
    username: 'rxltv0',
    url: 'https://www.instagram.com/rxltv0',
    icon: 'instagram',
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'TexDock',
    description:
      'Página web que enseña LaTeX básico de manera sencilla, con teoría breve y aprendizaje mediante la escritura de código.',
    shortDesc: 'Página para aprender LaTeX',
    url: 'https://rxltv.github.io/TexDock/',
    tags: ['Astro', 'LaTeX', 'Educación'],
    image: '/images/projects/logo_texdock.webp',
  },
];

// ─── Example: how to add a second project ──────────────────────────
// {
//   title: "Nombre del proyecto",
//   description: "Descripción breve del proyecto.",
//   url: "https://ejemplo.com",
//   tags: ["Astro"],
//   image: null,
// },

export const EDUCATION: Education[] = [
  {
    institution: 'Universidad Nacional Mayor de San Marcos',
    abbreviation: 'UNMSM',
    program: 'Matemática',
    status: 'Estudiante de Matemática · 5to ciclo',
    location: 'Lima, Perú',
  },
];

export const EXPERIENCE: Experience[] = [
  {
    role: 'Docente del Taller de Cálculo I y Matemática Básica',
    institution: 'Facultad de Ciencias Matemáticas — UNMSM',
    date: 'Marzo 2026 — Actualidad',
    modality: 'Tiempo parcial',
    description:
      'Desarrollo de clases presenciales para estudiantes ingresantes, elaboración de prácticas académicas y refuerzo de conceptos fundamentales de matemática básica y cálculo.',
  },
  {
    role: 'Docente del Área de Matemáticas',
    institution: 'Academia Reeduca',
    date: 'Enero 2026 — Actualidad',
    modality: 'Tiempo parcial',
    description:
      'Clases virtuales de matemática para estudiantes de primaria y secundaria, elaboración de ejercicios y seguimiento del avance académico.',
  },
  {
    role: 'Docente del Taller de Cálculo I',
    institution: 'Facultad de Ingeniería Eléctrica y Electrónica — UNMSM',
    date: 'Enero 2025 — Marzo 2025',
    description:
      'Clases dirigidas a estudiantes ingresantes, explicación de temas fundamentales de cálculo y elaboración de materiales de apoyo.',
  },
  {
    role: 'Docente de Geometría',
    institution: 'IEP San Judas Tadeo School',
    date: 'Agosto 2024 — Diciembre 2024',
    description:
      'Preparación y desarrollo de clases presenciales de matemática para estudiantes de secundaria, elaboración de ejercicios y apoyo en actividades académicas.',
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    title: 'Ponente del curso de Cálculo I en la UNMSM',
    entity: 'Facultad de Ciencias Matemáticas — UNMSM',
    image: null,
  },
];
