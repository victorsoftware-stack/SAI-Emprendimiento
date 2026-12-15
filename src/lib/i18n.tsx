"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

export type Lang = "es" | "en";

const DICTIONARY = {
  es: {
    brandSub: "Servicio · Aprendizaje · Innovación",
    nav: {
      explorePrograms: "Convocatorias",
      ventureStudio: "Mi Proyecto y Simulador",
      guides: "Guías para emprender",
      forAllies: "Para aliados",
      fundacionWeb: "Fundación SAI",
      saiEmpleo: "SAI Empleo",
      saiEducacion: "Educación SAI",
      allyPanel: "Panel Aliado",
      postProgram: "Publicar convocatoria",
      discoverVentures: "Explorar proyectos",
      viewPortal: "Ver portal",
      adminPanel: "Panel Admin",
      myApps: "Mis postulaciones",
      savedAlerts: "Guardados y alertas",
      myProject: "Mi Emprendimiento",
      noCapital: "Emprender sin capital",
      seedCapital: "Capital semilla",
      virtualNation: "100% Virtual",
      login: "Iniciar sesión",
      signup: "Crear cuenta",
      signupFree: "Crear cuenta gratis",
      logout: "Salir",
      logoutFull: "Cerrar sesión",
    },
    hero: {
      badge: "Fundación SAI · Emprendimiento Joven en Colombia",
      titlePre: "Convierte tu idea en un ",
      titleGrad: "emprendimiento real y sostenible",
      subtitle:
        "Arma tu Lean Canvas con Copiloto IA, calcula tu punto de equilibrio en pesos colombianos, sigue la ruta legal en Colombia y postula a capital semilla y mentorías gratuitas.",
      searchPlaceholder: "Idea, sector, fondo o entidad (toca para ver ideas populares)",
      popularIdeasTitle: "Ideas de emprendimiento con alta demanda en Colombia",
      allColombia: "Toda Colombia",
      virtualOnly: "100% Virtual Nacional",
      searchBtn: "Buscar oportunidades",
      searching: "Buscando...",
    },
    filters: {
      noCapital: "Sin capital inicial",
      seedCapital: "Capital semilla",
      fondoEmprender: "Fondo Emprender / SENA",
      virtual100: "100% Virtual",
      moreFilters: "Más filtros",
      stage: "Etapa del proyecto",
      fundingRange: "Financiación / Apoyo",
      sector: "Sector",
      modality: "Modalidad",
      fundingType: "Tipo de apoyo",
      sortBy: "Ordenar por",
      all: "Todas",
      allM: "Todos",
      anyStage: "Cualquier etapa",
      anyFunding: "Cualquier apoyo",
      recent: "Más recientes",
      highestFunding: "Mayor capital disponible",
      clearFilters: "Limpiar filtros",
    },
    toolsBanner: {
      eyebrow: "Caja de herramientas gratuita para emprender hoy",
      title: "Diseña, costea y valida tu negocio antes de gastar de más",
      studioBtn: "Abrir Estudio Emprendedor",
      aiBtn: "Generar Lean Canvas con IA",
      aiDesc: "Describe tu idea y obtén los 9 bloques del Lean Canvas + pasos de validación.",
      simBtn: "Simulador Financiero COP",
      simDesc: "Margen por unidad, punto de equilibrio mensual y recuperación de inversión.",
      legalBtn: "Ruta Legal Colombia (RUT / Cámara)",
      legalDesc: "Checklist paso a paso: de validar sin gastar hasta RUT DIAN y Ley 1780.",
      quizBtn: "Test de Madurez Emprendedora",
      quizDesc: "Diagnóstico en 1 minuto para saber en qué etapa estás y qué hacer hoy.",
    },
    programs: {
      availableTitle: "Convocatorias, Capital Semilla y Mentorías en Colombia",
      foundSingular: "oportunidad encontrada",
      foundPlural: "oportunidades encontradas",
      emptyTitle: "No encontramos convocatorias con esos criterios.",
      emptySub: "Prueba ampliando el departamento o limpiando los filtros.",
      featured: "Destacada SAI",
      verified: "Verificada",
      allySai: "Aliada SAI",
      noCapBadge: "Sin capital inicial",
      match: "% afinidad",
      saved: "Guardada",
      save: "Guardar",
      viewApply: "Ver y postular",
      today: "Hoy",
      yesterday: "Ayer",
      daysAgo: "Hace {n} días",
    },
    howItWorks: {
      trust1: "100% gratuito para emprendedores",
      trust2: "Aliados y fondos verificados por Fundación SAI",
      trust3: "Herramientas adaptadas a la ley colombiana",
      title: "¿Cómo te ayuda SAI Emprendimiento a emprender?",
      steps: [
        {
          num: "1",
          title: "Estructura tu idea con IA y Lean Canvas",
          desc: "Describe qué quieres vender y obtén tu modelo de negocio, clientes y primeros pasos sin riesgo.",
        },
        {
          num: "2",
          title: "Simula costos y punto de equilibrio en COP",
          desc: "Calcula tu margen real, cuántas unidades debes vender al mes y prepara tu plan imprimible en PDF.",
        },
        {
          num: "3",
          title: "Postula a mentorías y capital semilla",
          desc: "Conecta con Fondo Emprender, incubadoras aliadas y seguimiento de tus sesiones de pitch.",
        },
      ],
    },
    programDetail: {
      back: "Volver a convocatorias",
      loading: "Cargando convocatoria...",
      notFound: "Convocatoria no encontrada.",
      backHome: "Volver al inicio",
      verifiedAlly: "Entidad aliada verificada",
      location: "Cobertura",
      modality: "Modalidad",
      stage: "Etapa recomendada",
      fundingType: "Tipo de apoyo",
      funding: "Apoyo / Capital",
      descriptionTitle: "Descripción del programa",
      requirementsTitle: "Requisitos y criterios",
      benefitsTitle: "Beneficios para tu emprendimiento",
      reportBtn: "Reportar convocatoria",
      reportPlaceholder:
        "Cuéntanos si detectaste cobros indebidos, fraude o información confusa...",
      sendReport: "Enviar reporte",
      reportSuccess: "Gracias. Hemos registrado el reporte para revisión del equipo SAI.",
      applyTitle: "Postular mi emprendimiento",
      alreadyApplied: "Ya postulaste tu proyecto a esta convocatoria.",
      viewAppStatus: "Ver seguimiento de mi postulación",
      activeVentureLabel: "Proyecto activo que se adjuntará:",
      editVentureLink: "Editar mi proyecto / Lean Canvas",
      coverLetterLabel: "Pitch breve / por qué tu emprendimiento debe ser elegido",
      coverLetterPlaceholder:
        "Resume qué problema resuelves, tus ventas o pruebas piloto y cómo aprovecharías este apoyo...",
      answerPlaceholder: "Tu respuesta...",
      sending: "Enviando postulación...",
      sendApplication: "Postular mi emprendimiento",
      applySuccess:
        "¡Postulación enviada! Se adjuntó tu resumen de proyecto y puedes seguir el estado en Mis postulaciones.",
      applyError: "No se pudo enviar la postulación.",
    },
    banner: {
      eyebrow: "Para incubadoras, fondos, cámaras y mentores en Colombia",
      title: "Publica convocatorias y acompaña proyectos juveniles validados",
      desc: "Recibe emprendimientos con Lean Canvas completo y simulador financiero, evalúa avances por etapas, agenda sesiones de pitch y otorga mentoría.",
      cta: "Crear cuenta de aliado",
    },
    footer: {
      copy: "© 2026 SAI Emprendimiento · Fundación SAI · Colombia",
      fundacionLink: "Web Fundación SAI",
      virtual: "100% Virtual",
      noCapital: "Sin capital inicial",
      seedCapital: "Capital semilla",
      guides: "Guías",
    },
    login: {
      badge: "Acceso seguro",
      title: "Inicia sesión en SAI Emprendimiento",
      subtitle: "Ingresa como emprendedor, aliado/incubadora o administrador.",
      email: "Correo electrónico",
      password: "Contraseña",
      submit: "Iniciar sesión",
      submitting: "Ingresando...",
      demoTitle: "Cuentas de demostración (1 clic para probar)",
      entrepreneur: "Emprendedor",
      ally: "Aliado / Incubadora",
      admin: "Admin SAI",
      forgot: "¿Olvidaste tu contraseña?",
      noAccount: "¿Aún no tienes cuenta?",
      registerLink: "Regístrate gratis",
    },
    register: {
      title: "Crea tu cuenta en SAI Emprendimiento",
      subtitle: "Elige tu perfil para emprender o apoyar proyectos en Colombia.",
      imEntrepreneur: "Soy Emprendedor",
      imAlly: "Soy Aliado / Incubadora",
      fullName: "Nombre completo",
      allyLeadName: "Nombre del responsable o mentor",
      orgName: "Organización / Incubadora / Fondo",
      nit: "NIT (Colombia)",
      sector: "Enfoque principal",
      department: "Departamento",
      city: "Ciudad / Municipio",
      email: "Correo electrónico",
      password: "Contraseña (mín. 6 caracteres)",
      submit: "Crear cuenta gratis",
      submitting: "Creando cuenta...",
      hasAccount: "¿Ya tienes cuenta?",
      loginLink: "Inicia sesión",
    },
  },
  en: {
    brandSub: "Service · Learning · Innovation",
    nav: {
      explorePrograms: "Programs",
      ventureStudio: "My Venture & Simulator",
      guides: "Founder Guides",
      forAllies: "For Allies",
      fundacionWeb: "SAI Foundation",
      saiEmpleo: "SAI Jobs",
      saiEducacion: "SAI Education",
      allyPanel: "Ally Panel",
      postProgram: "Publish Program",
      discoverVentures: "Explore Ventures",
      viewPortal: "View Portal",
      adminPanel: "Admin Panel",
      myApps: "My Applications",
      savedAlerts: "Saved & Alerts",
      myProject: "My Venture",
      noCapital: "Start with $0 capital",
      seedCapital: "Seed capital",
      virtualNation: "100% Virtual",
      login: "Sign in",
      signup: "Sign up",
      signupFree: "Sign up free",
      logout: "Sign out",
      logoutFull: "Sign out",
    },
    hero: {
      badge: "SAI Foundation · Youth Entrepreneurship in Colombia",
      titlePre: "Turn your idea into a ",
      titleGrad: "real, sustainable venture",
      subtitle:
        "Build your Lean Canvas with our AI Copilot, calculate your break-even point in COP, follow the Colombian legal roadmap, and apply to seed capital and free mentorships.",
      searchPlaceholder: "Idea, sector, fund, or organization (tap for popular ideas)",
      popularIdeasTitle: "High-demand venture ideas in Colombia",
      allColombia: "All Colombia",
      virtualOnly: "100% Virtual Nationwide",
      searchBtn: "Search programs",
      searching: "Searching...",
    },
    filters: {
      noCapital: "Zero initial capital",
      seedCapital: "Seed capital",
      fondoEmprender: "Fondo Emprender / SENA",
      virtual100: "100% Virtual",
      moreFilters: "More filters",
      stage: "Venture stage",
      fundingRange: "Funding / Support",
      sector: "Sector",
      modality: "Modality",
      fundingType: "Support type",
      sortBy: "Sort by",
      all: "All",
      allM: "All",
      anyStage: "Any stage",
      anyFunding: "Any support",
      recent: "Most recent",
      highestFunding: "Highest funding",
      clearFilters: "Clear filters",
    },
    toolsBanner: {
      eyebrow: "Free toolkit to start your venture today",
      title: "Design, price, and validate your business before overspending",
      studioBtn: "Open Venture Studio",
      aiBtn: "Generate Lean Canvas with AI",
      aiDesc: "Describe your idea and get the 9 Lean Canvas blocks + week-one validation steps.",
      simBtn: "COP Financial Simulator",
      simDesc: "Unit margin, monthly break-even sales, and investment payback time.",
      legalBtn: "Colombian Legal Checklist",
      legalDesc: "Step-by-step checklist from zero-cost validation to DIAN RUT and Law 1780.",
      quizBtn: "Founder Readiness Quiz",
      quizDesc: "1-minute diagnosis to spot your current stage and immediate next move.",
    },
    programs: {
      availableTitle: "Seed Capital, Mentorship & Incubator Programs in Colombia",
      foundSingular: "program found",
      foundPlural: "programs found",
      emptyTitle: "No programs match those criteria.",
      emptySub: "Try widening the department or clearing filters.",
      featured: "SAI Featured",
      verified: "Verified",
      allySai: "SAI Ally",
      noCapBadge: "Zero capital start",
      match: "% match",
      saved: "Saved",
      save: "Save",
      viewApply: "View & Apply",
      today: "Today",
      yesterday: "Yesterday",
      daysAgo: "{n} days ago",
    },
    howItWorks: {
      trust1: "100% free for entrepreneurs",
      trust2: "Verified allies & funds by SAI Foundation",
      trust3: "Tailored to Colombian business rules",
      title: "How does SAI Emprendimiento help you launch?",
      steps: [
        {
          num: "1",
          title: "Structure your idea with AI & Lean Canvas",
          desc: "Describe what you want to sell and get your business model, target customers, and week-one steps.",
        },
        {
          num: "2",
          title: "Simulate costs & break-even in COP",
          desc: "Compute unit margin, monthly break-even sales, and export a print-ready PDF business plan.",
        },
        {
          num: "3",
          title: "Apply for mentorship & seed capital",
          desc: "Connect with Fondo Emprender, partner incubators, and track your pitch interviews.",
        },
      ],
    },
    programDetail: {
      back: "Back to programs",
      loading: "Loading program...",
      notFound: "Program not found.",
      backHome: "Back to home",
      verifiedAlly: "Verified partner organization",
      location: "Coverage",
      modality: "Modality",
      stage: "Target stage",
      fundingType: "Support type",
      funding: "Funding / Support",
      descriptionTitle: "Program description",
      requirementsTitle: "Requirements",
      benefitsTitle: "Benefits for your venture",
      reportBtn: "Report program",
      reportPlaceholder:
        "Tell us if you noticed improper fees, fraud, or misleading details...",
      sendReport: "Submit report",
      reportSuccess: "Thank you. Your report has been logged for SAI review.",
      applyTitle: "Apply with my venture",
      alreadyApplied: "Your venture has already applied to this program.",
      viewAppStatus: "Track my application",
      activeVentureLabel: "Active venture attached to application:",
      editVentureLink: "Edit my venture / Lean Canvas",
      coverLetterLabel: "Short pitch / why your venture should be selected",
      coverLetterPlaceholder:
        "Summarize the problem you solve, early sales/validation, and how you will use this support...",
      answerPlaceholder: "Your answer...",
      sending: "Submitting...",
      sendApplication: "Submit venture application",
      applySuccess:
        "Application sent! Your venture summary was attached and can be tracked in My Applications.",
      applyError: "Could not submit application.",
    },
    banner: {
      eyebrow: "For incubators, seed funds, chambers & mentors in Colombia",
      title: "Publish calls and mentor validated youth ventures",
      desc: "Receive ventures with structured Lean Canvas and financial projections, manage evaluation stages, and schedule pitch sessions.",
      cta: "Create ally account",
    },
    footer: {
      copy: "© 2026 SAI Emprendimiento · Fundación SAI · Colombia",
      fundacionLink: "SAI Foundation Web",
      virtual: "100% Virtual",
      noCapital: "Zero initial capital",
      seedCapital: "Seed capital",
      guides: "Guides",
    },
    login: {
      badge: "Secure access",
      title: "Sign in to SAI Emprendimiento",
      subtitle: "Sign in as an entrepreneur, ally/incubator, or admin.",
      email: "Email",
      password: "Password",
      submit: "Sign in",
      submitting: "Signing in...",
      demoTitle: "Demo accounts (click to fill)",
      entrepreneur: "Entrepreneur",
      ally: "Ally / Incubator",
      admin: "SAI Admin",
      forgot: "Forgot password?",
      noAccount: "Don't have an account yet?",
      registerLink: "Sign up free",
    },
    register: {
      title: "Create your SAI Emprendimiento account",
      subtitle: "Choose your profile to launch or support ventures in Colombia.",
      imEntrepreneur: "I am an Entrepreneur",
      imAlly: "I am an Ally / Incubator",
      fullName: "Full name",
      allyLeadName: "Lead mentor or coordinator name",
      orgName: "Organization / Incubator / Fund",
      nit: "NIT (Colombia)",
      sector: "Primary focus",
      department: "Department",
      city: "City",
      email: "Email",
      password: "Password (min 6 chars)",
      submit: "Create free account",
      submitting: "Creating account...",
      hasAccount: "Already have an account?",
      loginLink: "Sign in",
    },
  },
} as const;

const CATALOG_EN: Record<string, string> = {
  "Idea inicial": "Early idea",
  "Validación / Prototipo": "Validation / Prototype",
  "Primeras ventas": "Early traction / Sales",
  "Escalamiento / Capital semilla": "Scaling / Seed capital",
  "Virtual Nacional": "Virtual Nationwide",
  Híbrido: "Hybrid",
  Presencial: "In-person",
  "Capital semilla condonable": "Forgivable seed capital",
  "Mentoría gratuita": "Free mentorship",
  "Incentivo económico / Premio": "Grant / Award",
  "Incubación y red comercial": "Incubation & sales network",
  "Formación y formalización": "Training & formalization",
  "Alimentos y Gastronomía Local": "Food & Local Gastronomy",
  "Comercio Digital y E-commerce": "Digital Commerce & E-commerce",
  "Tecnología, Software y Servicios": "Tech, Software & Services",
  "Impacto Social y Comunitario": "Social & Community Impact",
  "Economía Verde y Reciclaje": "Green Economy & Recycling",
  "Agroindustria y Campo": "Agribusiness & Rural",
  "Moda, Artesanías y Diseño": "Fashion, Crafts & Design",
  "Educación y Tutorías": "Education & Tutoring",
  "Turismo Comunitario y Cultura": "Community Tourism & Culture",
  "Servicios Profesionales y Oficios": "Professional Services & Trades",
};

export function translateCatalogValue(lang: Lang, value?: string | null): string {
  if (!value) return "";
  if (lang === "es") return value;
  return CATALOG_EN[value] || value;
}

type LanguageContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (typeof DICTIONARY)[Lang];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const langListeners = new Set<() => void>();
function subscribeLang(cb: () => void) {
  langListeners.add(cb);
  return () => langListeners.delete(cb);
}
function getLangSnapshot(): Lang {
  if (typeof window === "undefined") return "es";
  try {
    return localStorage.getItem("sai_lang") === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore<Lang>(subscribeLang, getLangSnapshot, () => "es");

  function setLang(next: Lang) {
    try {
      localStorage.setItem("sai_lang", next);
    } catch {
      // ignore
    }
    langListeners.forEach((cb) => cb());
  }

  function toggleLang() {
    setLang(lang === "es" ? "en" : "es");
  }

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggleLang, t: DICTIONARY[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: "es" as Lang,
      setLang: () => {},
      toggleLang: () => {},
      t: DICTIONARY.es,
    };
  }
  return ctx;
}
