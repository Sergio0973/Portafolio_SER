/**
 * Contenido bilingüe del portafolio (ES / EN).
 * Ambas versiones comparten exactamente la misma estructura (`Translation`),
 * por lo que TypeScript avisa si una clave falta en alguno de los idiomas.
 *
 * Regla de contenido: solo información verificable (hoja de vida, repositorios
 * públicos o datos entregados por el autor). No se incluyen métricas inventadas.
 */

export type Language = 'es' | 'en';

export interface ProjectContent {
  /** Identificador estable: se usa para asociar icono y enlaces en Projects.tsx */
  id: 'midas' | 'nexus' | 'sdr' | 'bank' | 'grade' | 'lms';
  title: string;
  category: string;
  description: string;
  problem?: string;
  features?: string[];
  contribution?: string;
  value?: string;
  status?: string;
  diagramTitle?: string;
  diagramNodes?: string[];
  tags: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  date: string;
}

export interface TechCategory {
  name: string;
  items: string[];
}

const es = {
  meta: {
    skipToContent: 'Saltar al contenido',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    mainNav: 'Navegación principal',
    backToTop: 'Volver arriba',
  },
  nav: {
    home: 'Inicio',
    about: 'Sobre Mí',
    projects: 'Proyectos',
    skills: 'Habilidades',
    technologies: 'Tecnologías',
    contact: 'Contacto',
  },
  hero: {
    tagline: 'Dominando el flujo de datos',
    availability: 'Disponible para oportunidades',
    name: 'Sergio Andres',
    surname: 'Serrano Rivero',
    role: 'Desarrollador Junior Full Stack',
    specialties: [
      'APIs REST y Arquitectura de Software',
      'Gestión de Bases de Datos',
      'Inteligencia Artificial y Automatización',
      'Integración de Sistemas',
    ],
    description:
      'Tecnólogo en Desarrollo Computacional. Construyo soluciones de software de extremo a extremo, desde bases de datos, APIs REST e integración de sistemas hasta interfaces web, incorporando inteligencia artificial y automatización para resolver problemas reales de negocio.',
    viewWork: 'Ver mi trabajo',
    contact: 'Contactar',
    downloadCv: 'Hoja de vida',
    quote: 'El poder no está en la fuerza, sino en el control del sistema',
    photoAlt: 'Fotografía de Sergio Andrés Serrano Rivero',
  },
  about: {
    titleStart: 'Perfil del',
    titleAccent: 'Hechicero',
    subtitle: 'Quién soy, cómo trabajo y qué puedo aportar a tu equipo.',
    heroTitle: 'Desarrollador Junior Full Stack y',
    heroHighlight: 'Tecnólogo en Desarrollo Computacional',
    paragraph1: {
      pre: 'Soy Sergio Andrés Serrano Rivero, ',
      bold: 'Tecnólogo en Desarrollo Computacional',
      post: ', con formación complementaria en desarrollo de software, inteligencia artificial y automatización de procesos.',
    },
    paragraph2:
      'Trabajo a lo largo de todo el ciclo de una aplicación: modelado y gestión de bases de datos, diseño de APIs REST, integración entre sistemas e interfaces web, aplicando principios de arquitectura de software para que cada solución sea mantenible.',
    paragraph3: {
      pre: 'Me enfoco en ',
      bold: 'resolver problemas reales',
      post: ': automatizar tareas repetitivas, conectar sistemas que no se comunican y aprovechar la IA para que los equipos trabajen con datos confiables y procesos más ágiles.',
    },
    quote:
      'Mi objetivo es seguir creciendo como desarrollador, aportando soluciones bien construidas y aprendiendo de cada equipo y de cada reto.',
    valueHeading: 'Qué puedo aportar',
    highlights: [
      'Modelado, normalización y gestión de bases de datos relacionales y NoSQL.',
      'Diseño, desarrollo y documentación de APIs REST e integración entre sistemas.',
      'Arquitectura de software por capas para obtener código mantenible.',
      'Automatización de procesos y soluciones con IA: n8n, RAG y agentes.',
      'Desarrollo full stack con C# / .NET, Python, JavaScript y SQL.',
      'Trabajo colaborativo con Git y GitHub en proyectos de equipo.',
    ],
    educationHeading: 'Formación académica',
    education: [
      {
        title: 'Técnico Laboral por Competencias en Desarrollo e Implementación de Soluciones con IA',
        institution: 'Campuslands',
        date: 'Noviembre 2026',
      },
      {
        title: 'Tecnólogo en Desarrollo Computacional',
        institution: 'Unidades Tecnológicas de Santander',
        date: '2024',
      },
      {
        title: 'Técnico en Desarrollo Computacional',
        institution: 'SENA',
        date: '2017',
      },
      {
        title: 'Bachiller',
        institution: 'Colegio Técnico Microempresarial El Carmen',
        date: '2017',
      },
    ] as EducationItem[],
  },
  domain: {
    title: 'Dominio Infinito',
    mantra: 'A lo largo del cielo y la tierra, solo yo soy el honrado',
    description:
      'Como desarrollador full stack, mi dominio es el sistema completo. Cada línea de código es un conjuro, cada base de datos un ritual y cada integración una técnica que mantiene el flujo de datos bajo control.',
    imageAlt: 'Ilustración de técnica Hollow Purple',
  },
  projects: {
    titleStart: 'Dominio de',
    titleAccent: 'Expansión',
    subtitle: 'Proyectos donde aplico desarrollo de software, integración de sistemas e inteligencia artificial.',
    featuredLabel: 'Destacado',
    filters: {
      all: 'Todos',
      featured: 'Destacados',
      fullstack: 'Full Stack',
      ai: 'IA y Automatización',
    },
    viewCode: 'Ver Código',
    viewDemo: 'Ver Demo',
    privateRepo: 'Repositorio privado',
    privateRepoNote: 'Disponible bajo solicitud',
    restrictedRepo: 'Acceso restringido',
    showDetails: 'Ver detalles',
    hideDetails: 'Ocultar detalles',
    labels: {
      problem: 'Problema',
      features: 'Funcionalidades principales',
      contribution: 'Mi participación',
      value: 'Valor aportado',
      status: 'Estado',
      stack: 'Tecnologías y enfoque',
    },
    projects: [
      {
        id: 'midas',
        title: 'MIDAS',
        category: 'Software empresarial',
        description:
          'Solución de software empresarial orientada a la funcionalidad, la integración de sistemas, la arquitectura de software y la calidad del producto.',
        contribution: 'Integrante del equipo de desarrollo del proyecto.',
        diagramTitle: 'Enfoque técnico',
        diagramNodes: ['Funcionalidad', 'Integración', 'Arquitectura', 'Calidad'],
        tags: ['Integración de sistemas', 'Arquitectura de software', 'Calidad de producto'],
      },
      {
        id: 'nexus',
        title: 'NEXUS ODONTO',
        category: 'Sistema de gestión odontológica',
        description:
          'Sistema integral para clínicas odontológicas: pacientes, historia clínica, agenda, odontograma, notificaciones y control de acceso, con una API REST en .NET y base de datos Oracle.',
        problem:
          'Las clínicas suelen gestionar pacientes, citas e historias clínicas en herramientas dispersas, lo que dificulta el control de la información y la atención.',
        features: [
          'Pacientes e historia clínica: antecedentes, diagnósticos y procedimientos.',
          'Agenda de citas con disponibilidad configurable por profesional.',
          'Odontograma con notación FDI y hallazgos por superficie dental.',
          'Control de acceso con JWT, refresh tokens y permisos por módulo.',
          'Auditoría de eventos y notificaciones internas y por WhatsApp.',
        ],
        contribution:
          'Contribuidor del backend (API REST en .NET) dentro de un equipo de desarrollo, trabajando con control de versiones en GitHub.',
        value:
          'Centraliza la operación de la clínica en una plataforma modular basada en Clean Architecture, con seguridad por roles y documentación de la API en Swagger.',
        status: 'En evolución',
        diagramTitle: 'Clean Architecture',
        diagramNodes: ['Api (.NET)', 'Infrastructure (Oracle)', 'Application', 'Domain'],
        tags: ['.NET', 'C#', 'Oracle', 'Entity Framework', 'APIs REST', 'JWT', 'Docker', 'Swagger'],
      },
      {
        id: 'sdr',
        title: 'Agente SDR con IA',
        category: 'Inteligencia artificial y automatización',
        description:
          'Agente inteligente orientado a optimizar procesos comerciales: califica clientes potenciales y gestiona reuniones mediante APIs, RAG y flujos de automatización en n8n.',
        problem:
          'La calificación manual de prospectos y la coordinación de reuniones consumen tiempo del equipo comercial.',
        features: [
          'Calificación automatizada de clientes potenciales (leads).',
          'Gestión de reuniones mediante integración con APIs.',
          'Respuestas basadas en conocimiento del negocio con RAG.',
          'Orquestación de flujos con n8n.',
        ],
        value:
          'Permite que el equipo comercial dedique su tiempo a los prospectos con mayor potencial.',
        diagramTitle: 'Flujo de automatización',
        diagramNodes: ['Prospectos', 'Agente IA + RAG', 'n8n y APIs', 'Reuniones'],
        tags: ['n8n', 'Agentes de IA', 'RAG', 'APIs'],
      },
      {
        id: 'bank',
        title: 'Sistema Bancario',
        category: 'Aplicación transaccional',
        description:
          'Gestión de cuentas, transacciones y reportes con enfoque en consistencia y seguridad.',
        tags: ['C#', 'SQL Server', 'Entity Framework'],
      },
      {
        id: 'grade',
        title: 'Making The Grade',
        category: 'Plataforma educativa',
        description: 'Plataforma educativa para seguimiento de notas y progreso académico.',
        tags: ['JavaScript', 'Node.js', 'MongoDB'],
      },
      {
        id: 'lms',
        title: 'LMS Hogar',
        category: 'Gestión de aprendizaje',
        description:
          'Sistema de gestión de aprendizaje para capacitaciones internas y recursos digitales.',
        tags: ['React', 'TypeScript', 'Firebase'],
      },
    ] as ProjectContent[],
  },
  skills: {
    titleStart: 'Técnicas',
    titleAccent: 'Especiales',
    subtitle: 'Áreas de conocimiento y competencias que aplico en cada proyecto.',
    areasHeading: 'Áreas de conocimiento',
    areas: [
      'Desarrollo de software',
      'Arquitectura de software',
      'Gestión de bases de datos',
      'Integración de sistemas',
      'APIs REST',
      'Inteligencia artificial',
      'Automatización de procesos',
    ],
    softHeading: 'Competencias profesionales',
    soft: [
      'Pensamiento analítico',
      'Resolución de problemas',
      'Comunicación efectiva',
      'Trabajo en equipo',
      'Disciplina y responsabilidad',
      'Adaptabilidad al cambio',
      'Aprendizaje continuo',
    ],
    backgroundAlt: 'Fondo decorativo',
  },
  technologies: {
    titleStart: 'Arsenal',
    titleAccent: 'Tecnológico',
    subtitle: 'Tecnologías con las que he trabajado, organizadas por área.',
    categories: [
      { name: 'Lenguajes de programación', items: ['Python', 'JavaScript', 'C#', 'SQL'] },
      { name: 'Desarrollo de software', items: ['HTML5', 'CSS3', '.NET', 'APIs REST'] },
      { name: 'Bases de datos', items: ['MySQL', 'Oracle', 'PostgreSQL', 'MongoDB'] },
      { name: 'IA y automatización', items: ['n8n', 'Power Platform', 'RAG', 'Agentes de IA'] },
      { name: 'Herramientas de desarrollo', items: ['Git', 'GitHub', 'Docker', 'Swagger'] },
      { name: 'Otras tecnologías en proyectos', items: ['TypeScript', 'React', 'Node.js', 'Entity Framework'] },
    ] as TechCategory[],
  },
  contact: {
    titleStart: 'Establecer',
    titleAccent: 'Contacto',
    subtitle: '¿Buscas un desarrollador comprometido para tu equipo? Hablemos.',
    name: 'Nombre',
    email: 'Email',
    phone: 'Teléfono',
    message: 'Mensaje',
    infoHeading: 'Información',
    networksHeading: 'Redes y recursos',
    quote: 'El flujo de datos nunca se detiene, y mi respuesta tampoco lo hará.',
    placeholders: {
      name: 'Tu nombre',
      email: 'tu@email.com',
      message: 'Cuéntame sobre tu proyecto u oportunidad...',
    },
    submit: 'Enviar Mensaje',
    sending: 'Enviando...',
    success: '¡Mensaje enviado exitosamente! Te responderé pronto.',
    error: 'No se pudo enviar en este momento. Puedes escribirme directamente por correo:',
    fallbackAction: 'Abrir en mi cliente de correo',
    formNote: 'Tu mensaje se enviará directamente a mi correo electrónico.',
    mailSubject: 'Contacto desde el portafolio',
    cvEs: 'Hoja de vida (ES)',
    cvEn: 'Hoja de vida (EN)',
    copyEmail: 'Copiar correo',
    copied: '¡Copiado!',
    whatsapp: 'WhatsApp',
    whatsappMessage: 'Hola Sergio, vi tu portafolio y me gustaría conversar sobre una oportunidad.',
  },
  languageToggle: {
    toEnglish: 'Traducir a Inglés',
    toSpanish: 'Cambiar a Español',
  },
  footer: {
    copyright: '© 2026 Sergio Andres Serrano Rivero. Todos los derechos reservados.',
    phrase: 'El poder no está en la fuerza, sino en el control del sistema',
  },
  language: 'EN',
};

export type Translation = typeof es;

const en: Translation = {
  meta: {
    skipToContent: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    backToTop: 'Back to top',
  },
  nav: {
    home: 'Home',
    about: 'About Me',
    projects: 'Projects',
    skills: 'Skills',
    technologies: 'Technologies',
    contact: 'Contact',
  },
  hero: {
    tagline: 'Mastering data flow',
    availability: 'Open to opportunities',
    name: 'Sergio Andres',
    surname: 'Serrano Rivero',
    role: 'Junior Full Stack Developer',
    specialties: [
      'REST APIs & Software Architecture',
      'Database Management',
      'Artificial Intelligence & Automation',
      'Systems Integration',
    ],
    description:
      'Computer Development Technologist. I build end-to-end software solutions, from databases, REST APIs, and systems integration to web interfaces, incorporating artificial intelligence and automation to solve real business problems.',
    viewWork: 'View my work',
    contact: 'Contact',
    downloadCv: 'Resume',
    quote: 'Power is not in strength, but in control of the system',
    photoAlt: 'Photo of Sergio Andrés Serrano Rivero',
  },
  about: {
    titleStart: 'Sorcerer',
    titleAccent: 'Profile',
    subtitle: 'Who I am, how I work and what I can bring to your team.',
    heroTitle: 'Junior Full Stack Developer and',
    heroHighlight: 'Computer Development Technologist',
    paragraph1: {
      pre: 'I am Sergio Andrés Serrano Rivero, a ',
      bold: 'Computer Development Technologist',
      post: ' with complementary training in software development, artificial intelligence and process automation.',
    },
    paragraph2:
      'I work across the whole application lifecycle: database modeling and management, REST API design, systems integration and web interfaces, applying software architecture principles so every solution stays maintainable.',
    paragraph3: {
      pre: 'I focus on ',
      bold: 'solving real problems',
      post: ': automating repetitive tasks, connecting systems that do not talk to each other and leveraging AI so teams work with reliable data and faster processes.',
    },
    quote:
      'My goal is to keep growing as a developer, delivering well-built solutions and learning from every team and every challenge.',
    valueHeading: 'What I can bring',
    highlights: [
      'Modeling, normalization and management of relational and NoSQL databases.',
      'Design, development and documentation of REST APIs and systems integration.',
      'Layered software architecture for maintainable code.',
      'Process automation and AI solutions: n8n, RAG and agents.',
      'Full stack development with C# / .NET, Python, JavaScript and SQL.',
      'Collaborative work with Git and GitHub on team projects.',
    ],
    educationHeading: 'Education',
    education: [
      {
        title: 'Competency-Based Technical Degree in AI Solutions Development and Implementation',
        institution: 'Campuslands',
        date: 'November 2026',
      },
      {
        title: 'Computer Development Technologist',
        institution: 'Unidades Tecnológicas de Santander',
        date: '2024',
      },
      {
        title: 'Computer Development Technician',
        institution: 'SENA',
        date: '2017',
      },
      {
        title: 'High School Diploma',
        institution: 'Colegio Técnico Microempresarial El Carmen',
        date: '2017',
      },
    ],
  },
  domain: {
    title: 'Infinite Domain',
    mantra: 'Across heaven and earth, only I am honored',
    description:
      'As a full stack developer, my domain is the entire system. Every line of code is a spell, every database a ritual and every integration a technique that keeps the data flow under control.',
    imageAlt: 'Hollow Purple technique illustration',
  },
  projects: {
    titleStart: 'Domain',
    titleAccent: 'Expansion',
    subtitle: 'Projects where I apply software development, systems integration and artificial intelligence.',
    featuredLabel: 'Featured',
    filters: {
      all: 'All',
      featured: 'Featured',
      fullstack: 'Full Stack',
      ai: 'AI & Automation',
    },
    viewCode: 'View Code',
    viewDemo: 'View Demo',
    privateRepo: 'Private repository',
    privateRepoNote: 'Available on request',
    restrictedRepo: 'Restricted access',
    showDetails: 'Show details',
    hideDetails: 'Hide details',
    labels: {
      problem: 'Problem',
      features: 'Key features',
      contribution: 'My contribution',
      value: 'Value delivered',
      status: 'Status',
      stack: 'Technologies & focus',
    },
    projects: [
      {
        id: 'midas',
        title: 'MIDAS',
        category: 'Enterprise software',
        description:
          'Enterprise software solution focused on functionality, systems integration, software architecture and product quality.',
        contribution: 'Member of the project development team.',
        diagramTitle: 'Technical focus',
        diagramNodes: ['Functionality', 'Integration', 'Architecture', 'Quality'],
        tags: ['Systems integration', 'Software architecture', 'Product quality'],
      },
      {
        id: 'nexus',
        title: 'NEXUS ODONTO',
        category: 'Dental clinic management system',
        description:
          'Comprehensive system for dental clinics: patients, clinical records, scheduling, odontogram, notifications and access control, powered by a .NET REST API and an Oracle database.',
        problem:
          'Clinics often manage patients, appointments and clinical records across scattered tools, making information control and patient care harder.',
        features: [
          'Patients and clinical records: history, diagnoses and procedures.',
          'Appointment scheduling with configurable availability per professional.',
          'Odontogram with FDI notation and findings per tooth surface.',
          'Access control with JWT, refresh tokens and per-module permissions.',
          'Event auditing plus internal and WhatsApp notifications.',
        ],
        contribution:
          'Backend contributor (.NET REST API) within a development team, using version control on GitHub.',
        value:
          'Centralizes clinic operations in a modular platform based on Clean Architecture, with role-based security and API documentation in Swagger.',
        status: 'Ongoing',
        diagramTitle: 'Clean Architecture',
        diagramNodes: ['Api (.NET)', 'Infrastructure (Oracle)', 'Application', 'Domain'],
        tags: ['.NET', 'C#', 'Oracle', 'Entity Framework', 'REST APIs', 'JWT', 'Docker', 'Swagger'],
      },
      {
        id: 'sdr',
        title: 'AI SDR Agent',
        category: 'Artificial intelligence & automation',
        description:
          'Intelligent agent aimed at optimizing sales processes: it qualifies leads and manages meetings through APIs, RAG and n8n automation workflows.',
        problem:
          'Manual lead qualification and meeting coordination take up the sales team’s time.',
        features: [
          'Automated lead qualification.',
          'Meeting management through API integrations.',
          'Business-knowledge answers powered by RAG.',
          'Workflow orchestration with n8n.',
        ],
        value: 'Lets the sales team focus its time on the highest-potential prospects.',
        diagramTitle: 'Automation flow',
        diagramNodes: ['Leads', 'AI Agent + RAG', 'n8n & APIs', 'Meetings'],
        tags: ['n8n', 'AI Agents', 'RAG', 'APIs'],
      },
      {
        id: 'bank',
        title: 'Banking System',
        category: 'Transactional application',
        description:
          'Account, transaction, and reporting management focused on consistency and security.',
        tags: ['C#', 'SQL Server', 'Entity Framework'],
      },
      {
        id: 'grade',
        title: 'Making The Grade',
        category: 'Education platform',
        description: 'Education platform to track grades and academic progress.',
        tags: ['JavaScript', 'Node.js', 'MongoDB'],
      },
      {
        id: 'lms',
        title: 'Home LMS',
        category: 'Learning management',
        description: 'Learning management system for internal training and digital resources.',
        tags: ['React', 'TypeScript', 'Firebase'],
      },
    ],
  },
  skills: {
    titleStart: 'Special',
    titleAccent: 'Techniques',
    subtitle: 'Knowledge areas and competencies I apply in every project.',
    areasHeading: 'Knowledge areas',
    areas: [
      'Software development',
      'Software architecture',
      'Database management',
      'Systems integration',
      'REST APIs',
      'Artificial intelligence',
      'Process automation',
    ],
    softHeading: 'Professional competencies',
    soft: [
      'Analytical thinking',
      'Problem solving',
      'Effective communication',
      'Teamwork',
      'Discipline & responsibility',
      'Adaptability to change',
      'Continuous learning',
    ],
    backgroundAlt: 'Decorative background',
  },
  technologies: {
    titleStart: 'Technological',
    titleAccent: 'Arsenal',
    subtitle: 'Technologies I have worked with, organized by area.',
    categories: [
      { name: 'Programming languages', items: ['Python', 'JavaScript', 'C#', 'SQL'] },
      { name: 'Software development', items: ['HTML5', 'CSS3', '.NET', 'REST APIs'] },
      { name: 'Databases', items: ['MySQL', 'Oracle', 'PostgreSQL', 'MongoDB'] },
      { name: 'AI & automation', items: ['n8n', 'Power Platform', 'RAG', 'AI Agents'] },
      { name: 'Development tools', items: ['Git', 'GitHub', 'Docker', 'Swagger'] },
      { name: 'Other technologies used in projects', items: ['TypeScript', 'React', 'Node.js', 'Entity Framework'] },
    ],
  },
  contact: {
    titleStart: 'Establish',
    titleAccent: 'Contact',
    subtitle: 'Looking for a committed developer for your team? Let’s talk.',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    message: 'Message',
    infoHeading: 'Information',
    networksHeading: 'Networks & resources',
    quote: 'Data flow never stops, and neither will my response.',
    placeholders: {
      name: 'Your name',
      email: 'you@email.com',
      message: 'Tell me about your project or opportunity...',
    },
    submit: 'Send Message',
    sending: 'Sending...',
    success: 'Message sent successfully! I will reply soon.',
    error: 'Could not send right now. You can reach me directly by email:',
    fallbackAction: 'Open in my email client',
    formNote: 'Your message will be sent directly to my email inbox.',
    mailSubject: 'Contact from portfolio',
    cvEs: 'Resume (ES)',
    cvEn: 'Resume (EN)',
    copyEmail: 'Copy email',
    copied: 'Copied!',
    whatsapp: 'WhatsApp',
    whatsappMessage: 'Hi Sergio, I saw your portfolio and would like to talk about an opportunity.',
  },
  languageToggle: {
    toEnglish: 'Switch to English',
    toSpanish: 'Switch to Spanish',
  },
  footer: {
    copyright: '© 2026 Sergio Andres Serrano Rivero. All rights reserved.',
    phrase: 'Power is not in strength, but in control of the system',
  },
  language: 'ES',
};

export const translations: Record<Language, Translation> = { es, en };
