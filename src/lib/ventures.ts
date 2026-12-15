export const SAI_WEB_URL =
  process.env.NEXT_PUBLIC_SAI_WEB_URL || "https://sai-web-principal.vercel.app";
export const SAI_EMPLEO_URL =
  process.env.NEXT_PUBLIC_SAI_EMPLEO_URL || "https://sai-empleo.netlify.app";
export const SAI_EDUCACION_URL =
  process.env.NEXT_PUBLIC_SAI_EDUCACION_URL || "https://sai-educacion.vercel.app";

export type VentureStage = "Idea inicial" | "Validación" | "Capital semilla";

export type VentureProgram = {
  id: string;
  title: string;
  entity: string;
  stage: VentureStage;
  scope: string;
  amount: string;
  deadline: string;
  summary: string;
};

export const VENTURE_PROGRAMS: VentureProgram[] = [
  {
    id: "v-1",
    title: "Fondo Emprender SENA — Convocatoria Nacional Juvenil",
    entity: "SENA Colombia",
    stage: "Capital semilla",
    scope: "32 departamentos · Colombia",
    amount: "Hasta 80–120 SMMLV (condonable)",
    deadline: "Cierres periódicos",
    summary:
      "Financiación para planes de negocio viables liderados por aprendices, técnicos o tecnólogos jóvenes.",
  },
  {
    id: "v-2",
    title: "Laboratorio de Emprendimiento Social Escuela para la Vida",
    entity: "Fundación SAI",
    stage: "Idea inicial",
    scope: "Bogotá y Virtual Nacional",
    amount: "Mentoría 100% gratuita",
    deadline: "Cohorte enero 2027",
    summary:
      "Acompañamiento paso a paso para pasar de una idea comunitaria o digital a tus primeros clientes reales.",
  },
  {
    id: "v-3",
    title: "Programa de Impulso al Microemprendimiento y Finanzas",
    entity: "Aliados Regionales Colombia",
    stage: "Validación",
    scope: "Ciudades principales e intermedias",
    amount: "Acompañamiento + red comercial",
    deadline: "Convocatoria abierta",
    summary:
      "Herramientas de costos, ventas digitales y formalización tributaria simplificada (RUT / cámara de comercio).",
  },
  {
    id: "v-4",
    title: "Reto Innovación Verde y Economía Popular Joven",
    entity: "Ecosistema Impacto SAI",
    stage: "Capital semilla",
    scope: "Nacional",
    amount: "Incentivo $5.000.000 - $15.000.000 COP",
    deadline: "Próxima apertura",
    summary:
      "Apoyo para proyectos sostenibles en reciclaje, agroindustria local, tecnología educativa o turismo comunitario.",
  },
];

export function formatCop(value: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}
