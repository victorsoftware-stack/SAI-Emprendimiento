export type VentureProgramItem = {
  id: string;
  title: string;
  description: string;
  requirements: string;
  benefits: string;
  sector: string;
  stage: string;
  modality: string;
  fundingType: string;
  department: string;
  city: string;
  fundingMinCop: number | null;
  fundingMaxCop: number | null;
  fundingLabel: string;
  noInitialCapitalRequired: boolean;
  deadlineLabel: string;
  isFeatured: boolean;
  status: "PUBLISHED" | "PAUSED" | "CLOSED";
  createdAt: string;
  screeningQuestions: string[];
  ally: {
    id: string;
    name: string;
    isVerified: boolean;
    isAllyBadge: boolean;
    description: string;
    sector: string;
    city: string;
    department: string;
  };
  applicantsCount: number;
};

export const INITIAL_PROGRAMS: VentureProgramItem[] = [
  {
    id: "prog-fondo-emprender",
    title: "Fondo Emprender SENA — Capital Semilla Nacional Juvenil",
    description:
      "Financiación condonable para planes de negocio viables en cualquier región de Colombia liderados por aprendices SENA, técnicos, tecnólogos o profesionales jóvenes.",
    requirements:
      "- Emprendedor colombiano mayor de edad con formación SENA, técnica o universitaria\n- Plan de negocio con validación inicial y proyección financiera clara\n- Compromiso de generación de empleo o ventas formales en el primer año",
    benefits:
      "Capital semilla condonable de hasta 80 a 120 SMMLV, asesoría gratuita en Centro de Desarrollo Empresarial SENA y acompañamiento técnico.",
    sector: "Tecnología, Software y Servicios",
    stage: "Escalamiento / Capital semilla",
    modality: "Híbrido",
    fundingType: "Capital semilla condonable",
    department: "Bogotá D.C.",
    city: "Bogotá",
    fundingMinCop: 45000000,
    fundingMaxCop: 140000000,
    fundingLabel: "Hasta 80–120 SMMLV (condonable)",
    noInitialCapitalRequired: false,
    deadlineLabel: "Cierres periódicos 2026–2027",
    isFeatured: true,
    status: "PUBLISHED",
    createdAt: "2026-12-10T09:00:00.000Z",
    screeningQuestions: [
      "¿Cuál es el problema concreto que resuelve tu emprendimiento y quién te compra?",
      "¿Cuánto necesitas de capital semilla y en qué activos lo invertirías?",
      "¿Ya realizaste tus primeras ventas piloto o entrevistas a clientes?",
    ],
    ally: {
      id: "ally-sena",
      name: "Red Emprendimiento SENA & Aliados",
      isVerified: true,
      isAllyBadge: true,
      description:
        "Ecosistema nacional de centros de desarrollo empresarial que acompaña planes de negocio condonables en los 32 departamentos.",
      sector: "Formación y Capital Semilla",
      city: "Bogotá",
      department: "Bogotá D.C.",
    },
    applicantsCount: 28,
  },
  {
    id: "prog-sai-lab",
    title: "Laboratorio de Emprendimiento Social Escuela para la Vida",
    description:
      "Programa 100% gratuito de Fundación SAI para pasar de una idea sin capital inicial a tus primeras ventas reales con mentoría semanal y simulador de costos.",
    requirements:
      "- Tener una idea de negocio o microemprendimiento en etapa temprana\n- No requiere experiencia previa ni capital inicial\n- Disponibilidad de 3 horas semanales para mentoría virtual o presencial",
    benefits:
      "Mentoría 1 a 1 sin costo, plantillas de WhatsApp Business, diseño de Lean Canvas, acceso a ferias locales y certificado Fundación SAI.",
    sector: "Impacto Social y Comunitario",
    stage: "Idea inicial",
    modality: "Virtual Nacional",
    fundingType: "Mentoría gratuita",
    department: "Bogotá D.C.",
    city: "Bogotá",
    fundingMinCop: 0,
    fundingMaxCop: 0,
    fundingLabel: "Mentoría 100% gratuita",
    noInitialCapitalRequired: true,
    deadlineLabel: "Cohorte enero 2027 · Inscripción abierta",
    isFeatured: true,
    status: "PUBLISHED",
    createdAt: "2026-12-12T10:30:00.000Z",
    screeningQuestions: [
      "Describe en 3 líneas qué producto o servicio quieres ofrecer.",
      "¿Qué te impide arrancar esta semana (clientes, costos, tiempo o conocimientos)?",
    ],
    ally: {
      id: "ally-sai",
      name: "Fundación SAI · Escuela para la Vida",
      isVerified: true,
      isAllyBadge: true,
      description:
        "Organización social colombiana enfocada en Servicio, Aprendizaje e Innovación para el empleo y emprendimiento juvenil.",
      sector: "Impacto Social y Comunitario",
      city: "Bogotá",
      department: "Bogotá D.C.",
    },
    applicantsCount: 41,
  },
  {
    id: "prog-micro-economia",
    title: "Impulso al Microemprendimiento, Costos y Formalización",
    description:
      "Acompañamiento práctico en finanzas de bolsillo, ventas digitales, RUT ante la DIAN, Cámara de Comercio y acceso a microcréditos productivos de bajo interés.",
    requirements:
      "- Emprendimiento en marcha o prototipo con mínimo 1 mes de pruebas\n- Interés en formalizar ventas y llevar contabilidad básica",
    benefits:
      "Asesoría tributaria simplificada, conexión con red comercial regional e incentivo de hasta $5.000.000 COP para inventario o herramientas.",
    sector: "Alimentos y Gastronomía Local",
    stage: "Validación / Prototipo",
    modality: "Híbrido",
    fundingType: "Incentivo económico / Premio",
    department: "Antioquia",
    city: "Medellín",
    fundingMinCop: 2000000,
    fundingMaxCop: 5000000,
    fundingLabel: "$2.000.000 - $5.000.000 COP + mentoría",
    noInitialCapitalRequired: true,
    deadlineLabel: "Convocatoria abierta",
    isFeatured: false,
    status: "PUBLISHED",
    createdAt: "2026-12-09T14:00:00.000Z",
    screeningQuestions: [
      "¿Cuánto cuesta producir una unidad de tu producto y a cuánto la vendes?",
      "¿Cuántos clientes has atendido en los últimos 30 días?",
    ],
    ally: {
      id: "ally-antioquia",
      name: "Impulso Productivo Antioquia",
      isVerified: true,
      isAllyBadge: true,
      description:
        "Alianza regional de cámaras locales y mentores financieros para fortalecer microempresas de barrio y economía popular.",
      sector: "Alimentos y Gastronomía Local",
      city: "Medellín",
      department: "Antioquia",
    },
    applicantsCount: 19,
  },
  {
    id: "prog-economia-verde",
    title: "Reto Innovación Verde y Economía Popular Joven",
    description:
      "Capital semilla y visibilidad nacional para proyectos sostenibles en reciclaje, agroindustria local, empaques ecológicos, turismo comunitario o energía limpia.",
    requirements:
      "- Proyecto liderado por jóvenes de 18 a 32 años en cualquier municipio de Colombia\n- Enfoque demostrable de impacto ambiental o comunitario",
    benefits:
      "Incentivo no reembolsable entre $5.000.000 y $15.000.000 COP, bootcamp virtual intensivo y difusión en redes de aliados.",
    sector: "Economía Verde y Reciclaje",
    stage: "Primeras ventas",
    modality: "Virtual Nacional",
    fundingType: "Incentivo económico / Premio",
    department: "Valle del Cauca",
    city: "Cali",
    fundingMinCop: 5000000,
    fundingMaxCop: 15000000,
    fundingLabel: "$5.000.000 - $15.000.000 COP",
    noInitialCapitalRequired: false,
    deadlineLabel: "Cierra 30 de enero 2027",
    isFeatured: true,
    status: "PUBLISHED",
    createdAt: "2026-12-11T16:00:00.000Z",
    screeningQuestions: [
      "¿Qué impacto ambiental o comunitario medible genera tu proyecto?",
      "¿Cuál ha sido tu facturación o avance de validación hasta hoy?",
    ],
    ally: {
      id: "ally-verde",
      name: "Ecosistema Impacto Verde Colombia",
      isVerified: true,
      isAllyBadge: true,
      description:
        "Red nacional de aceleración para negocios sostenibles y economía circular juvenil.",
      sector: "Economía Verde y Reciclaje",
      city: "Cali",
      department: "Valle del Cauca",
    },
    applicantsCount: 22,
  },
  {
    id: "prog-comercio-digital",
    title: "Aceleradora Comercio Digital y Ventas por WhatsApp / E-commerce",
    description:
      "Aprende a montar tu tienda virtual sin costos fijos altos, automatizar pedidos por WhatsApp, calcular envíos nacionales y escalar pauta con presupuesto mínimo.",
    requirements:
      "- Producto físico o servicio digital listo para comercializar\n- Smartphone o computador con acceso a internet",
    benefits:
      "6 semanas de acompañamiento práctico, auditoría de catálogo digital y beca en herramientas de cobro y logística.",
    sector: "Comercio Digital y E-commerce",
    stage: "Validación / Prototipo",
    modality: "Virtual Nacional",
    fundingType: "Incubación y red comercial",
    department: "Atlántico",
    city: "Barranquilla",
    fundingMinCop: 0,
    fundingMaxCop: 3000000,
    fundingLabel: "Incubación + bonos logísticos $3M",
    noInitialCapitalRequired: true,
    deadlineLabel: "Cupos semanales",
    isFeatured: false,
    status: "PUBLISHED",
    createdAt: "2026-12-08T11:20:00.000Z",
    screeningQuestions: [
      "¿Qué canal digital usas actualmente para vender (Instagram, WhatsApp, TikTok, web)?",
    ],
    ally: {
      id: "ally-caribe",
      name: "Hub Digital Caribe Emprende",
      isVerified: true,
      isAllyBadge: false,
      description:
        "Aceleradora digital de la Región Caribe enfocada en ventas en línea y microexportación.",
      sector: "Comercio Digital y E-commerce",
      city: "Barranquilla",
      department: "Atlántico",
    },
    applicantsCount: 15,
  },
  {
    id: "prog-santander-tech",
    title: "Semillero Tech & Servicios Digitales (Cero Inversión en Oficina)",
    description:
      "Programa para freelancers, desarrolladores, diseñadores y agencias nacientes que quieren pasar de trabajos sueltos a una empresa formal de servicios B2B.",
    requirements:
      "- Habilidad técnica o digital comprobable (programación, diseño, pauta, soporte, edición)\n- Portafolio básico o primer proyecto realizado",
    benefits:
      "Plantillas de contratos y cotizaciones en COP/USD, mentoría comercial B2B y capital semilla de hasta $18.000.000 COP para mejores equipos.",
    sector: "Tecnología, Software y Servicios",
    stage: "Primeras ventas",
    modality: "Virtual Nacional",
    fundingType: "Incubación y red comercial",
    department: "Santander",
    city: "Bucaramanga",
    fundingMinCop: 4000000,
    fundingMaxCop: 18000000,
    fundingLabel: "Hasta $18.000.000 COP + red B2B",
    noInitialCapitalRequired: true,
    deadlineLabel: "Convocatoria mensual",
    isFeatured: false,
    status: "PUBLISHED",
    createdAt: "2026-12-07T08:45:00.000Z",
    screeningQuestions: [
      "¿Qué servicio B2B ofreces y cuál es el ticket promedio de tu cliente?",
    ],
    ally: {
      id: "ally-santander",
      name: "Parque Tecnológico Oriente",
      isVerified: true,
      isAllyBadge: false,
      description:
        "Centro de emprendimiento digital en Santander para startups y agencias jóvenes.",
      sector: "Tecnología, Software y Servicios",
      city: "Bucaramanga",
      department: "Santander",
    },
    applicantsCount: 12,
  },
  {
    id: "prog-agro-cafetero",
    title: "Ruta Agroindustria, Café de Origen y Turismo Comunitario",
    description:
      "Impulsa emprendimientos rurales y urbanos con valor agregado en alimentos, transformación agrícola, artesanías y experiencias turísticas sostenibles.",
    requirements:
      "- Proyecto productivo en regiones cafeteras, rurales o municipios intermedios\n- Disposición para participar en ruedas de negocio presenciales o virtuales",
    benefits:
      "Asistencia en empaques, registro INVIMA simplificado, conexión con compradores y fondo rotatorio hasta $25.000.000 COP.",
    sector: "Agroindustria y Campo",
    stage: "Escalamiento / Capital semilla",
    modality: "Presencial",
    fundingType: "Capital semilla condonable",
    department: "Caldas",
    city: "Manizales",
    fundingMinCop: 8000000,
    fundingMaxCop: 25000000,
    fundingLabel: "Hasta $25.000.000 COP",
    noInitialCapitalRequired: false,
    deadlineLabel: "Cierra 15 de febrero 2027",
    isFeatured: false,
    status: "PUBLISHED",
    createdAt: "2026-12-06T13:15:00.000Z",
    screeningQuestions: [
      "¿De qué municipio eres y qué producto o experiencia transformas?",
    ],
    ally: {
      id: "ally-eje",
      name: "Alianza Agro & Cultura Eje Cafetero",
      isVerified: true,
      isAllyBadge: true,
      description:
        "Consorcio de cooperativas y mentores para emprendedores rurales y turismo sostenible.",
      sector: "Agroindustria y Campo",
      city: "Manizales",
      department: "Caldas",
    },
    applicantsCount: 17,
  },
  {
    id: "prog-mujeres-jovenes",
    title: "Escuela de Finanzas, Costeo y Primeras Ventas (Sin Capital Inicial)",
    description:
      "Taller intensivo de 4 semanas para emprender desde casa con servicios, tutorías, moda o alimentos sin endeudarte, dominando precios y flujo de caja diario.",
    requirements:
      "- Cualquier persona en Colombia con ganas de iniciar un ingreso propio\n- No necesitas tener empresa registrada ni capital ahorrado",
    benefits:
      "Plantillas gratuitas de flujo de caja, guía paso a paso de Nequi/Daviplata Negocios, y acceso directo a micro-retos de capital.",
    sector: "Moda, Artesanías y Diseño",
    stage: "Idea inicial",
    modality: "Virtual Nacional",
    fundingType: "Formación y formalización",
    department: "Cundinamarca",
    city: "Chía",
    fundingMinCop: 0,
    fundingMaxCop: 1500000,
    fundingLabel: "Formación gratis + bono $1.5M",
    noInitialCapitalRequired: true,
    deadlineLabel: "Inscripción continua",
    isFeatured: false,
    status: "PUBLISHED",
    createdAt: "2026-12-05T15:30:00.000Z",
    screeningQuestions: [
      "¿Cuántas horas a la semana puedes dedicarle a tu emprendimiento?",
    ],
    ally: {
      id: "ally-cundinamarca",
      name: "Red Mujeres y Jóvenes Emprendedores",
      isVerified: true,
      isAllyBadge: true,
      description:
        "Iniciativa de educación financiera práctica y autonomía económica para emprendedores primerizos.",
      sector: "Formación y formalización",
      city: "Chía",
      department: "Cundinamarca",
    },
    applicantsCount: 34,
  },
];
