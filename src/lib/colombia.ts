export const SAI_WEB_URL =
  process.env.NEXT_PUBLIC_SAI_WEB_URL || "https://sai-web-principal.vercel.app";
export const SAI_EMPLEO_URL =
  process.env.NEXT_PUBLIC_SAI_EMPLEO_URL || "https://sai-empleo.netlify.app";
export const SAI_EDUCACION_URL =
  process.env.NEXT_PUBLIC_SAI_EDUCACION_URL || "https://sai-educacion.vercel.app";

export const COLOMBIA_DEPARTMENTS: Record<string, string[]> = {
  Amazonas: ["Leticia", "Puerto Nariño"],
  Antioquia: ["Medellín", "Envigado", "Itagüí", "Bello", "Rionegro", "Apartadó"],
  Arauca: ["Arauca", "Saravena", "Tame"],
  Atlántico: ["Barranquilla", "Soledad", "Malambo", "Sabanalarga"],
  "Bogotá D.C.": ["Bogotá"],
  Bolívar: ["Cartagena", "Magangué", "Turbaco"],
  Boyacá: ["Tunja", "Duitama", "Sogamoso", "Chiquinquirá"],
  Caldas: ["Manizales", "La Dorada", "Villamaría"],
  Caquetá: ["Florencia", "San Vicente del Caguán"],
  Casanare: ["Yopal", "Aguazul", "Villanueva"],
  Cauca: ["Popayán", "Santander de Quilichao"],
  Cesar: ["Valledupar", "Aguachica"],
  Chocó: ["Quibdó", "Istmina"],
  Córdoba: ["Montería", "Lorica", "Sahagún"],
  Cundinamarca: ["Chía", "Soacha", "Zipaquirá", "Fusagasugá", "Facatativá", "Mosquera"],
  Guainía: ["Inírida"],
  Guaviare: ["San José del Guaviare"],
  Huila: ["Neiva", "Pitalito", "Garzón"],
  "La Guajira": ["Riohacha", "Maicao", "Uribia"],
  Magdalena: ["Santa Marta", "Ciénaga"],
  Meta: ["Villavicencio", "Acacías", "Granada"],
  Nariño: ["Pasto", "Ipiales", "Tumaco"],
  "Norte de Santander": ["Cúcuta", "Ocaña", "Pamplona"],
  Putumayo: ["Mocoa", "Puerto Asís"],
  Quindío: ["Armenia", "Calarcá", "Montenegro"],
  Risaralda: ["Pereira", "Dosquebradas", "Santa Rosa de Cabal"],
  "San Andrés y Providencia": ["San Andrés", "Providencia"],
  Santander: ["Bucaramanga", "Floridablanca", "Girón", "Piedecuesta", "Barrancabermeja"],
  Sucre: ["Sincelejo", "Corozal"],
  Tolima: ["Ibagué", "Espinal", "Melgar"],
  "Valle del Cauca": ["Cali", "Palmira", "Buenaventura", "Tuluá", "Buga", "Jamundí"],
  Vaupés: ["Mitú"],
  Vichada: ["Puerto Carreño"],
};

export const DEPARTMENT_NAMES = Object.keys(COLOMBIA_DEPARTMENTS);

export const VENTURE_SECTORS = [
  "Alimentos y Gastronomía Local",
  "Comercio Digital y E-commerce",
  "Tecnología, Software y Servicios",
  "Impacto Social y Comunitario",
  "Economía Verde y Reciclaje",
  "Agroindustria y Campo",
  "Moda, Artesanías y Diseño",
  "Educación y Tutorías",
  "Turismo Comunitario y Cultura",
  "Servicios Profesionales y Oficios",
] as const;

export const VENTURE_STAGES = [
  "Idea inicial",
  "Validación / Prototipo",
  "Primeras ventas",
  "Escalamiento / Capital semilla",
] as const;

export const SUPPORT_MODALITIES = [
  "Virtual Nacional",
  "Híbrido",
  "Presencial",
] as const;

export const FUNDING_TYPES = [
  "Capital semilla condonable",
  "Mentoría gratuita",
  "Incentivo económico / Premio",
  "Incubación y red comercial",
  "Formación y formalización",
] as const;

export const SMMLV_COP = 1423500;

export const FUNDING_RANGES = [
  { id: "MENTORSHIP_ONLY", label: "Mentoría / Formación gratuita", min: 0, max: 0 },
  { id: "MICRO_5M", label: "Hasta $5.000.000 COP", min: 1, max: 5000000 },
  { id: "SEED_5_30M", label: "$5M a $30M COP", min: 5000000, max: 30000000 },
  { id: "SENA_30M_PLUS", label: "Más de $30M COP (Fondo Emprender)", min: 30000000, max: null },
] as const;

export const POPULAR_VENTURE_IDEAS = [
  "Tienda virtual por WhatsApp e Instagram",
  "Alimentos saludables y repostería artesanal",
  "Servicios de marketing digital y diseño",
  "Desarrollo web y automatización para pymes",
  "Reciclaje y economía circular comunitaria",
  "Café de origen y productos del agro",
  "Tutorías académicas y cursos cortos",
  "Moda sostenible y confección local",
  "Mantenimiento tecnológico y soporte",
  "Turismo local y experiencias culturales",
] as const;

export const VENTURE_APP_STATUS_LABELS: Record<string, string> = {
  SENT: "Postulación enviada",
  VIEWED: "Proyecto revisado",
  IN_REVIEW: "En evaluación",
  PITCH: "Sesión Pitch / Entrevista",
  FINALIST: "Preseleccionado",
  FUNDED: "Aprobado / Financiado",
  DISCARDED: "No seleccionado",
  WITHDRAWN: "Retirada",
};

export const FORMALIZATION_STEPS = [
  {
    id: "validate-problem",
    step: "01",
    title: "Validar problema y primeros 5 clientes",
    costLabel: "$0 COP",
    summary:
      "Antes de gastar en local o trámites, entrevista a 10 personas de tu público y realiza al menos 5 ventas piloto por WhatsApp o presencial.",
  },
  {
    id: "unit-economics",
    step: "02",
    title: "Definir costos, precio y punto de equilibrio",
    costLabel: "$0 COP",
    summary:
      "Calcula costo unitario, gastos fijos, margen por venta y cuántas unidades necesitas vender al mes para no trabajar a pérdida.",
  },
  {
    id: "digital-presence",
    step: "03",
    title: "Catálogo WhatsApp Business + marca sin choque",
    costLabel: "$0 COP",
    summary:
      "Crea un catálogo claro con precios y verifica en la SIC y redes sociales que el nombre de tu emprendimiento esté libre.",
  },
  {
    id: "rut-dian",
    step: "04",
    title: "Inscripción gratuita en el RUT (DIAN)",
    costLabel: "Gratis",
    summary:
      "Obtén tu Registro Único Tributario con el código CIIU de tu actividad económica para emitir cuentas de cobro y vender formalmente a empresas.",
  },
  {
    id: "camara-comercio",
    step: "05",
    title: "Matrícula Mercantil y Ley de Emprendimiento Juvenil",
    costLabel: "Beneficio Ley 1780",
    summary:
      "Si tienes entre 18 y 35 años, consulta la exención del primer año de matrícula mercantil para pequeñas empresas jóvenes en Cámara de Comercio.",
  },
  {
    id: "seed-funding",
    step: "06",
    title: "Postulación a Fondo Emprender / Capital Semilla",
    costLabel: "Financiación condonable",
    summary:
      "Con validación comprobada, cifras claras y acompañamiento SENA o Fundación SAI, presenta tu plan de negocio a convocatorias de capital semilla.",
  },
] as const;

export const ALLY_PLANS = [
  {
    id: "FREE",
    name: "Red Comunitaria",
    priceCop: 0,
    period: "Gratis",
    featuredCredits: 0,
    allyBadge: false,
    features: [
      "Publica hasta 2 convocatorias o mentorías activas",
      "Panel evaluador con etapas y descarga de resúmenes",
      "Verificación institucional Fundación SAI",
    ],
  },
  {
    id: "ALLY",
    name: "Incubadora Aliada SAI",
    priceCop: 220000,
    period: "/ mes",
    featuredCredits: 3,
    allyBadge: true,
    recommended: true,
    features: [
      "Hasta 10 convocatorias o retos activos simultáneos",
      "3 créditos de Convocatoria Destacada al mes",
      "Sello 'Aliado Emprendimiento SAI'",
      "Acceso al directorio de proyectos validados",
    ],
  },
  {
    id: "PRO",
    name: "Fondo Impacto Nacional",
    priceCop: 480000,
    period: "/ mes",
    featuredCredits: 10,
    allyBadge: true,
    features: [
      "Convocatorias ilimitadas en los 32 departamentos",
      "10 créditos de Convocatoria Destacada al mes",
      "Sello Aliado + prioridad nacional y mentorías grupales",
      "Reporte semestral de impacto emprendedor RSE",
    ],
  },
] as const;

export function formatCop(amount?: number | null): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return "";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(amount);
}
