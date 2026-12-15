"use client";

import { useSyncExternalStore } from "react";
import { INITIAL_PROGRAMS, type VentureProgramItem } from "@/lib/programs";

export type UserRole = "ENTREPRENEUR" | "ALLY" | "ADMIN";

export type StoreUser = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  department: string;
  city: string;
  isActive: boolean;
  allyProfile?: {
    id: string;
    name: string;
    nit: string;
    description: string;
    sector: string;
    department: string;
    city: string;
    website: string;
    isVerified: boolean;
    isAllyBadge: boolean;
    plan: "FREE" | "ALLY" | "PRO";
    featuredCredits: number;
  };
};

export type VentureProject = {
  id: string;
  ownerId: string;
  ownerName: string;
  name: string;
  tagline: string;
  sector: string;
  stage: string;
  department: string;
  city: string;
  whatsappOrPhone: string;
  websiteOrCatalog: string;
  teamSize: string;
  isPublic: boolean;
  problem: string;
  customerSegment: string;
  valueProposition: string;
  solution: string;
  channels: string;
  revenueStreams: string;
  costStructure: string;
  keyMetrics: string;
  unfairAdvantage: string;
  initialInvestmentCop: number;
  monthlyFixedCostsCop: number;
  unitVariableCostCop: number;
  unitPriceCop: number;
  monthlyTargetUnits: number;
  completedLegalSteps: string[];
  updatedAt: string;
};

export type VentureAlert = {
  id: string;
  userId: string;
  keyword: string;
  department: string;
  modality: string;
  stage: string;
  sector: string;
  frequency: string;
};

export type PitchSession = {
  id: string;
  scheduledAt: string;
  modality: "Virtual" | "Presencial" | "Telefónica";
  locationOrLink: string;
  status: "PROPOSED" | "CONFIRMED" | "RESCHEDULE_REQUESTED" | "CANCELLED";
  notes: string;
};

export type AppMessage = {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  content: string;
  createdAt: string;
};

export type VentureApplication = {
  id: string;
  programId: string;
  applicantId: string;
  applicantName: string;
  applicantEmail: string;
  ventureSnapshot: VentureProject;
  status:
    | "SENT"
    | "VIEWED"
    | "IN_REVIEW"
    | "PITCH"
    | "FINALIST"
    | "FUNDED"
    | "DISCARDED"
    | "WITHDRAWN";
  coverPitch: string;
  screeningAnswers: { question: string; answer: string }[];
  rating: number | null;
  evaluatorNotes: string;
  messages: AppMessage[];
  pitchSessions: PitchSession[];
  createdAt: string;
  updatedAt: string;
};

export type ProgramReport = {
  id: string;
  programId: string;
  programTitle: string;
  reporterEmail: string;
  reason: string;
  status: "OPEN" | "RESOLVED" | "DISMISSED";
  createdAt: string;
};

export type StoreNotification = {
  id: string;
  userId: string;
  title: string;
  body: string;
  link: string;
  isRead: boolean;
  createdAt: string;
};

export type EmprendimientoStoreState = {
  currentUserId: string | null;
  users: StoreUser[];
  ventures: VentureProject[];
  guestVenture: VentureProject;
  programs: VentureProgramItem[];
  savedByUser: Record<string, string[]>;
  alerts: VentureAlert[];
  applications: VentureApplication[];
  reports: ProgramReport[];
  notifications: StoreNotification[];
};

const STORAGE_KEY = "sai_emp_store_v1";
const STORE_EVENT = "sai_emp_store_change";

function createDefaultVenture(ownerId: string, ownerName: string): VentureProject {
  return {
    id: `venture-${ownerId}`,
    ownerId,
    ownerName,
    name: "Postres Saludables del Barrio",
    tagline: "Snacks nutritivos y económicos bajo pedido para estudiantes y oficinas",
    sector: "Alimentos y Gastronomía Local",
    stage: "Validación / Prototipo",
    department: "Bogotá D.C.",
    city: "Bogotá",
    whatsappOrPhone: "+57 300 555 0142",
    websiteOrCatalog: "https://fundacionsai.org",
    teamSize: "2 personas (socio operativo y ventas)",
    isPublic: true,
    problem:
      "Estudiantes universitarios y trabajadores de oficina tienen pocas opciones de snacks saludables por debajo de $8.000 COP cerca de su zona.",
    customerSegment:
      "Jóvenes universitarios (18-28 años) y empleados de oficinas pequeñas en Bogotá que compran por WhatsApp y Nequi.",
    valueProposition:
      "Postres artesanales sin azúcar añadida, empacados en envase retornable y entregados a domicilio en menos de 45 minutos.",
    solution:
      "Producción diaria bajo pedido previo por WhatsApp Business para evitar desperdicios e inventario estancado.",
    channels: "Catálogo WhatsApp Business, Instagram local, referidos en campus universitarios.",
    revenueStreams: "Venta unitaria ($7.500 COP) y paquetes semanales de 5 snacks ($34.000 COP).",
    costStructure: "Insumos por porción, empaques compostables, transporte local y datos móviles.",
    keyMetrics: "Pedidos semanales recurrentes, margen por porción y porcentaje de clientes que recompran.",
    unfairAdvantage: "Receta casera probada con comunidad cercana y operación desde cocina domiciliaria sin arriendo.",
    initialInvestmentCop: 600000,
    monthlyFixedCostsCop: 160000,
    unitVariableCostCop: 3600,
    unitPriceCop: 7500,
    monthlyTargetUnits: 120,
    completedLegalSteps: ["validate-problem", "unit-economics"],
    updatedAt: "2026-12-12T12:00:00.000Z",
  };
}

function createSeedState(): EmprendimientoStoreState {
  const demoEntrepreneur: StoreUser = {
    id: "user-ent-demo",
    name: "Camila Torres",
    email: "emprendedor@correo.co",
    password: "Password123!",
    role: "ENTREPRENEUR",
    department: "Bogotá D.C.",
    city: "Bogotá",
    isActive: true,
  };

  const demoAlly: StoreUser = {
    id: "user-ally-demo",
    name: "Andrés Mejía",
    email: "aliado@fundacionsai.org",
    password: "Password123!",
    role: "ALLY",
    department: "Bogotá D.C.",
    city: "Bogotá",
    isActive: true,
    allyProfile: {
      id: "ally-sai",
      name: "Fundación SAI · Escuela para la Vida",
      nit: "900.845.120-4",
      description:
        "Organización social colombiana enfocada en Servicio, Aprendizaje e Innovación para impulsar jóvenes emprendedores.",
      sector: "Impacto Social y Comunitario",
      department: "Bogotá D.C.",
      city: "Bogotá",
      website: "https://fundacionsai.org",
      isVerified: true,
      isAllyBadge: true,
      plan: "ALLY",
      featuredCredits: 3,
    },
  };

  const demoAdmin: StoreUser = {
    id: "user-admin-demo",
    name: "Coordinación SAI",
    email: "admin@fundacionsai.org",
    password: "Password123!",
    role: "ADMIN",
    department: "Bogotá D.C.",
    city: "Bogotá",
    isActive: true,
  };

  const demoVenture = createDefaultVenture(demoEntrepreneur.id, demoEntrepreneur.name);
  const secondPublicVenture: VentureProject = {
    ...createDefaultVenture("user-ent-2", "Mateo Restrepo"),
    id: "venture-eco-medellin",
    name: "EcoBolsa Circular Medellín",
    tagline: "Empaques reutilizables hechos con excedentes textiles de confección",
    sector: "Economía Verde y Reciclaje",
    stage: "Primeras ventas",
    department: "Antioquia",
    city: "Medellín",
    problem:
      "Pequeños comercios de ropa y alimentos gastan mucho en bolsas desechables contaminantes.",
    customerSegment: "Tiendas independientes, panaderías y cafeterías en Valle de Aburrá.",
    valueProposition:
      "Bolsas durables personalizadas con sello del comercio a menor costo por uso que el plástico.",
    initialInvestmentCop: 950000,
    monthlyFixedCostsCop: 240000,
    unitVariableCostCop: 2400,
    unitPriceCop: 5800,
    monthlyTargetUnits: 210,
    completedLegalSteps: ["validate-problem", "unit-economics", "digital-presence", "rut-dian"],
  };

  const demoApp: VentureApplication = {
    id: "app-demo-1",
    programId: "prog-sai-lab",
    applicantId: demoEntrepreneur.id,
    applicantName: demoEntrepreneur.name,
    applicantEmail: demoEntrepreneur.email,
    ventureSnapshot: demoVenture,
    status: "PITCH",
    coverPitch:
      "Ya validamos 35 pedidos semanales con estudiantes en Bogotá y queremos escalar nuestro sistema de envases retornables con mentoría SAI.",
    screeningAnswers: [
      {
        question: "Describe en 3 líneas qué producto o servicio quieres ofrecer.",
        answer:
          "Snacks saludables y postres artesanales a precio justo para estudiantes y oficinas en Bogotá.",
      },
      {
        question: "¿Qué te impide arrancar esta semana (clientes, costos, tiempo o conocimientos)?",
        answer:
          "Queremos ordenar costos de domicilio y formalizar el RUT para venderle a cafeterías aliadas.",
      },
    ],
    rating: 5,
    evaluatorNotes: "Excelente validación temprana con clientes reales y margen unitario sano.",
    messages: [
      {
        id: "msg-1",
        senderId: demoAlly.id,
        senderName: "Fundación SAI · Escuela para la Vida",
        senderRole: "ALLY",
        content:
          "¡Hola Camila! Revisamos tu Lean Canvas y cifras de punto de equilibrio. Te invitamos a una sesión de mentoría pitch esta semana.",
        createdAt: "2026-12-13T15:00:00.000Z",
      },
    ],
    pitchSessions: [
      {
        id: "pitch-1",
        scheduledAt: "2026-12-20T16:00:00.000Z",
        modality: "Virtual",
        locationOrLink: "https://meet.google.com/sai-mentoria-emprende",
        status: "PROPOSED",
        notes: "Prepara tu simulador financiero de 3 minutos.",
      },
    ],
    createdAt: "2026-12-12T18:00:00.000Z",
    updatedAt: "2026-12-13T15:05:00.000Z",
  };

  return {
    currentUserId: null,
    users: [demoEntrepreneur, demoAlly, demoAdmin],
    ventures: [demoVenture, secondPublicVenture],
    guestVenture: createDefaultVenture("guest", "Emprendedor Invitado"),
    programs: INITIAL_PROGRAMS,
    savedByUser: {
      [demoEntrepreneur.id]: ["prog-fondo-emprender", "prog-micro-economia"],
    },
    alerts: [
      {
        id: "alert-demo-1",
        userId: demoEntrepreneur.id,
        keyword: "capital semilla",
        department: "Bogotá D.C.",
        modality: "Virtual Nacional",
        stage: "Validación / Prototipo",
        sector: "Alimentos y Gastronomía Local",
        frequency: "Semanal",
      },
    ],
    applications: [demoApp],
    reports: [],
    notifications: [
      {
        id: "notif-demo-1",
        userId: demoEntrepreneur.id,
        title: "Sesión de Pitch propuesta",
        body: "Fundación SAI · Escuela para la Vida propuso una mentoría virtual para tu proyecto Postres Saludables del Barrio.",
        link: "/emprendedor/postulaciones",
        isRead: false,
        createdAt: "2026-12-13T15:05:00.000Z",
      },
      {
        id: "notif-demo-ally-1",
        userId: demoAlly.id,
        title: "Nueva postulación recibida",
        body: "Camila Torres postuló el proyecto 'Postres Saludables del Barrio' al Laboratorio de Emprendimiento Social.",
        link: "/aliado",
        isRead: false,
        createdAt: "2026-12-12T18:00:00.000Z",
      },
    ],
  };
}

const SERVER_SNAPSHOT: EmprendimientoStoreState = createSeedState();

let cachedRaw: string | null = null;
let cachedSnapshot: EmprendimientoStoreState = SERVER_SNAPSHOT;

function emitStoreChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(STORE_EVENT));
  }
}

export function getStoreSnapshot(): EmprendimientoStoreState {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createSeedState();
      const serialized = JSON.stringify(seed);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedSnapshot = seed;
      return cachedSnapshot;
    }
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }
    const parsed = JSON.parse(raw) as EmprendimientoStoreState;
    cachedRaw = raw;
    cachedSnapshot = parsed;
    return cachedSnapshot;
  } catch {
    return cachedSnapshot;
  }
}

export function updateStore(
  updater: (prev: EmprendimientoStoreState) => EmprendimientoStoreState
): EmprendimientoStoreState {
  const prev = getStoreSnapshot();
  const next = updater(prev);
  if (typeof window !== "undefined") {
    try {
      const serialized = JSON.stringify(next);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedSnapshot = next;
    } catch {
      cachedSnapshot = next;
    }
  } else {
    cachedSnapshot = next;
  }
  emitStoreChange();
  return next;
}

function subscribeStore(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const onStore = () => callback();
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener(STORE_EVENT, onStore);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(STORE_EVENT, onStore);
    window.removeEventListener("storage", onStorage);
  };
}

export function useEmprendimientoStore() {
  const state = useSyncExternalStore(
    subscribeStore,
    getStoreSnapshot,
    () => SERVER_SNAPSHOT
  );

  const currentUser = state.currentUserId
    ? state.users.find((u) => u.id === state.currentUserId && u.isActive) || null
    : null;

  const activeVenture: VentureProject =
    currentUser && currentUser.role === "ENTREPRENEUR"
      ? state.ventures.find((v) => v.ownerId === currentUser.id) ||
        createDefaultVenture(currentUser.id, currentUser.name)
      : state.guestVenture;

  const savedIds = currentUser
    ? state.savedByUser[currentUser.id] || []
    : state.savedByUser["guest"] || [];

  const unreadCount = currentUser
    ? state.notifications.filter((n) => n.userId === currentUser.id && !n.isRead).length
    : 0;

  return {
    state,
    currentUser,
    activeVenture,
    savedIds,
    unreadCount,
  };
}

// === Domain Actions ===

export function loginWithCredentials(
  email: string,
  password: string
): { ok: true; user: StoreUser } | { ok: false; error: string } {
  const cleanEmail = email.trim().toLowerCase();
  const snap = getStoreSnapshot();
  const found = snap.users.find(
    (u) => u.email.toLowerCase() === cleanEmail && u.password === password
  );
  if (!found) {
    return { ok: false, error: "Correo o contraseña incorrectos." };
  }
  if (!found.isActive) {
    return { ok: false, error: "Esta cuenta se encuentra suspendida temporalmente." };
  }
  updateStore((prev) => ({ ...prev, currentUserId: found.id }));
  return { ok: true, user: found };
}

export function registerAccount(input: {
  role: "ENTREPRENEUR" | "ALLY";
  name: string;
  email: string;
  password: string;
  orgName?: string;
  nit?: string;
  sector?: string;
  department: string;
  city: string;
}): { ok: true; user: StoreUser } | { ok: false; error: string } {
  const cleanEmail = input.email.trim().toLowerCase();
  const snap = getStoreSnapshot();
  if (snap.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
    return { ok: false, error: "Ya existe una cuenta registrada con este correo." };
  }
  if (input.password.length < 6) {
    return { ok: false, error: "La contraseña debe tener al menos 6 caracteres." };
  }

  const userId = `user-${Date.now()}`;
  const allyId = `ally-${Date.now()}`;
  const newUser: StoreUser = {
    id: userId,
    name: input.name.trim(),
    email: cleanEmail,
    password: input.password,
    role: input.role,
    department: input.department,
    city: input.city,
    isActive: true,
    ...(input.role === "ALLY"
      ? {
          allyProfile: {
            id: allyId,
            name: (input.orgName || input.name).trim(),
            nit: (input.nit || "").trim(),
            description: "Organización aliada registrada en SAI Emprendimiento.",
            sector: input.sector || "Impacto Social y Comunitario",
            department: input.department,
            city: input.city,
            website: "",
            isVerified: false,
            isAllyBadge: false,
            plan: "FREE",
            featuredCredits: 0,
          },
        }
      : {}),
  };

  updateStore((prev) => {
    const nextVentures = [...prev.ventures];
    if (input.role === "ENTREPRENEUR") {
      nextVentures.unshift({
        ...prev.guestVenture,
        id: `venture-${userId}`,
        ownerId: userId,
        ownerName: newUser.name,
        department: input.department,
        city: input.city,
        updatedAt: new Date().toISOString(),
      });
    }
    return {
      ...prev,
      users: [...prev.users, newUser],
      ventures: nextVentures,
      currentUserId: userId,
      notifications: [
        {
          id: `notif-welcome-${Date.now()}`,
          userId,
          title:
            input.role === "ALLY"
              ? "Bienvenido a SAI Emprendimiento (Aliado)"
              : "¡Bienvenido a SAI Emprendimiento!",
          body:
            input.role === "ALLY"
              ? "Ya puedes publicar convocatorias y mentorías. Un administrador SAI verificará tu cuenta pronto."
              : "Tu proyecto está listo para editar en Mi Emprendimiento, calcular tu punto de equilibrio y postular gratis.",
          link: input.role === "ALLY" ? "/aliado" : "/emprendedor/mi-proyecto",
          isRead: false,
          createdAt: new Date().toISOString(),
        },
        ...prev.notifications,
      ],
    };
  });

  return { ok: true, user: newUser };
}

export function logoutAccount() {
  updateStore((prev) => ({ ...prev, currentUserId: null }));
}

export function saveActiveVenture(patch: Partial<VentureProject>) {
  updateStore((prev) => {
    const user = prev.currentUserId
      ? prev.users.find((u) => u.id === prev.currentUserId)
      : null;
    const now = new Date().toISOString();

    if (user && user.role === "ENTREPRENEUR") {
      const idx = prev.ventures.findIndex((v) => v.ownerId === user.id);
      const base =
        idx >= 0 ? prev.ventures[idx] : createDefaultVenture(user.id, user.name);
      const updated: VentureProject = {
        ...base,
        ...patch,
        ownerId: user.id,
        ownerName: user.name,
        updatedAt: now,
      };
      const ventures =
        idx >= 0
          ? prev.ventures.map((v, i) => (i === idx ? updated : v))
          : [updated, ...prev.ventures];
      return { ...prev, ventures };
    }

    return {
      ...prev,
      guestVenture: {
        ...prev.guestVenture,
        ...patch,
        updatedAt: now,
      },
    };
  });
}

export function toggleSavedProgram(programId: string): boolean {
  let nowSaved = false;
  updateStore((prev) => {
    const key = prev.currentUserId || "guest";
    const current = prev.savedByUser[key] || [];
    const exists = current.includes(programId);
    nowSaved = !exists;
    const nextList = exists
      ? current.filter((id) => id !== programId)
      : [programId, ...current];
    return {
      ...prev,
      savedByUser: {
        ...prev.savedByUser,
        [key]: nextList,
      },
    };
  });
  return nowSaved;
}

export function submitProgramApplication(input: {
  programId: string;
  coverPitch: string;
  screeningAnswers: { question: string; answer: string }[];
}): { ok: true } | { ok: false; error: string } {
  const snap = getStoreSnapshot();
  const user = snap.currentUserId
    ? snap.users.find((u) => u.id === snap.currentUserId)
    : null;

  if (!user) {
    return { ok: false, error: "Inicia sesión como emprendedor para postular tu proyecto." };
  }
  if (user.role !== "ENTREPRENEUR") {
    return { ok: false, error: "Solo cuentas de emprendedor pueden postular a convocatorias." };
  }
  const already = snap.applications.find(
    (a) =>
      a.programId === input.programId &&
      a.applicantId === user.id &&
      a.status !== "WITHDRAWN"
  );
  if (already) {
    return { ok: false, error: "Ya postulaste tu proyecto a esta convocatoria." };
  }

  const program = snap.programs.find((p) => p.id === input.programId);
  const venture =
    snap.ventures.find((v) => v.ownerId === user.id) ||
    createDefaultVenture(user.id, user.name);
  const now = new Date().toISOString();

  const newApp: VentureApplication = {
    id: `app-${Date.now()}`,
    programId: input.programId,
    applicantId: user.id,
    applicantName: user.name,
    applicantEmail: user.email,
    ventureSnapshot: venture,
    status: "SENT",
    coverPitch: input.coverPitch.trim(),
    screeningAnswers: input.screeningAnswers,
    rating: null,
    evaluatorNotes: "",
    messages: [],
    pitchSessions: [],
    createdAt: now,
    updatedAt: now,
  };

  updateStore((prev) => {
    const allyUser = program
      ? prev.users.find((u) => u.allyProfile?.id === program.ally.id)
      : null;
    const extraNotifs: StoreNotification[] = allyUser
      ? [
          {
            id: `notif-${Date.now()}`,
            userId: allyUser.id,
            title: "Nueva postulación emprendedora",
            body: `${user.name} postuló '${venture.name}' a ${program?.title || "tu convocatoria"}.`,
            link: "/aliado",
            isRead: false,
            createdAt: now,
          },
        ]
      : [];

    return {
      ...prev,
      applications: [newApp, ...prev.applications],
      notifications: [...extraNotifs, ...prev.notifications],
    };
  });

  return { ok: true };
}

export function createVentureAlert(input: {
  keyword: string;
  department: string;
  modality: string;
  stage: string;
  sector: string;
}) {
  updateStore((prev) => {
    const userId = prev.currentUserId || "guest";
    const alert: VentureAlert = {
      id: `alert-${Date.now()}`,
      userId,
      keyword: input.keyword.trim(),
      department: input.department,
      modality: input.modality,
      stage: input.stage,
      sector: input.sector,
      frequency: "Semanal",
    };
    return { ...prev, alerts: [alert, ...prev.alerts] };
  });
}

export function deleteVentureAlert(alertId: string) {
  updateStore((prev) => ({
    ...prev,
    alerts: prev.alerts.filter((a) => a.id !== alertId),
  }));
}

export function withdrawApplication(appId: string) {
  updateStore((prev) => ({
    ...prev,
    applications: prev.applications.map((a) =>
      a.id === appId
        ? { ...a, status: "WITHDRAWN", updatedAt: new Date().toISOString() }
        : a
    ),
  }));
}

export function sendAppMessage(applicationId: string, content: string) {
  const clean = content.trim();
  if (!clean) return;
  updateStore((prev) => {
    const user = prev.currentUserId
      ? prev.users.find((u) => u.id === prev.currentUserId)
      : null;
    if (!user) return prev;
    const now = new Date().toISOString();
    const senderName =
      user.role === "ALLY" && user.allyProfile?.name
        ? user.allyProfile.name
        : user.name;
    const msg: AppMessage = {
      id: `msg-${Date.now()}`,
      senderId: user.id,
      senderName,
      senderRole: user.role,
      content: clean,
      createdAt: now,
    };
    return {
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === applicationId
          ? { ...a, messages: [...a.messages, msg], updatedAt: now }
          : a
      ),
    };
  });
}

export function updatePitchStatus(
  applicationId: string,
  pitchId: string,
  status: PitchSession["status"]
) {
  updateStore((prev) => ({
    ...prev,
    applications: prev.applications.map((a) =>
      a.id === applicationId
        ? {
            ...a,
            updatedAt: new Date().toISOString(),
            pitchSessions: a.pitchSessions.map((p) =>
              p.id === pitchId ? { ...p, status } : p
            ),
          }
        : a
    ),
  }));
}

export function updateApplicationEvaluation(
  applicationId: string,
  patch: {
    status?: VentureApplication["status"];
    rating?: number | null;
    evaluatorNotes?: string;
  }
) {
  updateStore((prev) => {
    const now = new Date().toISOString();
    const targetApp = prev.applications.find((a) => a.id === applicationId);
    const program = targetApp
      ? prev.programs.find((p) => p.id === targetApp.programId)
      : null;
    const extraNotifs: StoreNotification[] =
      targetApp && patch.status && patch.status !== targetApp.status
        ? [
            {
              id: `notif-status-${Date.now()}`,
              userId: targetApp.applicantId,
              title: "Actualización en tu postulación",
              body: `Tu proyecto '${targetApp.ventureSnapshot.name}' avanzó en ${program?.title || "la convocatoria"} (${patch.status}).`,
              link: "/emprendedor/postulaciones",
              isRead: false,
              createdAt: now,
            },
          ]
        : [];
    return {
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === applicationId ? { ...a, ...patch, updatedAt: now } : a
      ),
      notifications: [...extraNotifs, ...prev.notifications],
    };
  });
}

export function schedulePitchSession(
  applicationId: string,
  input: {
    scheduledAt: string;
    modality: PitchSession["modality"];
    locationOrLink: string;
    notes: string;
  }
) {
  updateStore((prev) => {
    const now = new Date().toISOString();
    const targetApp = prev.applications.find((a) => a.id === applicationId);
    const newSession: PitchSession = {
      id: `pitch-${Date.now()}`,
      scheduledAt: input.scheduledAt,
      modality: input.modality,
      locationOrLink: input.locationOrLink,
      status: "PROPOSED",
      notes: input.notes,
    };
    const extraNotifs: StoreNotification[] = targetApp
      ? [
          {
            id: `notif-pitch-${Date.now()}`,
            userId: targetApp.applicantId,
            title: "Nueva sesión Pitch programada",
            body: `Tienes una invitación de pitch (${input.modality}) para tu proyecto '${targetApp.ventureSnapshot.name}'.`,
            link: "/emprendedor/postulaciones",
            isRead: false,
            createdAt: now,
          },
        ]
      : [];
    return {
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === applicationId
          ? {
              ...a,
              status: "PITCH",
              pitchSessions: [...a.pitchSessions, newSession],
              updatedAt: now,
            }
          : a
      ),
      notifications: [...extraNotifs, ...prev.notifications],
    };
  });
}

export function updateAllyProfile(
  patch: Partial<NonNullable<StoreUser["allyProfile"]>>
) {
  updateStore((prev) => {
    if (!prev.currentUserId) return prev;
    return {
      ...prev,
      users: prev.users.map((u) =>
        u.id === prev.currentUserId && u.allyProfile
          ? { ...u, allyProfile: { ...u.allyProfile, ...patch } }
          : u
      ),
    };
  });
}

export function publishAllyProgram(input: {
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
  screeningQuestions: string[];
}): { ok: true; programId: string } | { ok: false; error: string } {
  const snap = getStoreSnapshot();
  const user = snap.currentUserId
    ? snap.users.find((u) => u.id === snap.currentUserId)
    : null;
  if (!user || user.role !== "ALLY" || !user.allyProfile) {
    return { ok: false, error: "Debes iniciar sesión como Aliado / Incubadora." };
  }
  const ally = user.allyProfile;
  const programId = `prog-${Date.now()}`;
  const newProgram: VentureProgramItem = {
    id: programId,
    title: input.title.trim(),
    description: input.description.trim(),
    requirements: input.requirements.trim(),
    benefits: input.benefits.trim(),
    sector: input.sector,
    stage: input.stage,
    modality: input.modality,
    fundingType: input.fundingType,
    department: input.department,
    city: input.city,
    fundingMinCop: input.fundingMinCop,
    fundingMaxCop: input.fundingMaxCop,
    fundingLabel: input.fundingLabel.trim() || "Mentoría y acompañamiento",
    noInitialCapitalRequired: input.noInitialCapitalRequired,
    deadlineLabel: input.deadlineLabel.trim() || "Convocatoria abierta",
    isFeatured: false,
    status: "PUBLISHED",
    createdAt: new Date().toISOString(),
    screeningQuestions: input.screeningQuestions.filter((q) => q.trim().length > 0),
    ally: {
      id: ally.id,
      name: ally.name,
      isVerified: ally.isVerified,
      isAllyBadge: ally.isAllyBadge,
      description: ally.description,
      sector: ally.sector,
      city: ally.city,
      department: ally.department,
    },
    applicantsCount: 0,
  };

  updateStore((prev) => ({
    ...prev,
    programs: [newProgram, ...prev.programs],
  }));

  return { ok: true, programId };
}

export function updateAllyProgram(
  programId: string,
  action: "PUBLISHED" | "PAUSED" | "CLOSED" | "duplicate" | "feature"
) {
  updateStore((prev) => {
    const user = prev.currentUserId
      ? prev.users.find((u) => u.id === prev.currentUserId)
      : null;
    const target = prev.programs.find((p) => p.id === programId);
    if (!target) return prev;

    if (action === "duplicate") {
      const copy: VentureProgramItem = {
        ...target,
        id: `prog-${Date.now()}`,
        title: `${target.title} (Copia)`,
        isFeatured: false,
        status: "PUBLISHED",
        createdAt: new Date().toISOString(),
        applicantsCount: 0,
      };
      return { ...prev, programs: [copy, ...prev.programs] };
    }

    if (action === "feature") {
      if (!user?.allyProfile || user.allyProfile.featuredCredits <= 0) {
        return prev;
      }
      return {
        ...prev,
        users: prev.users.map((u) =>
          u.id === user.id && u.allyProfile
            ? {
                ...u,
                allyProfile: {
                  ...u.allyProfile,
                  featuredCredits: u.allyProfile.featuredCredits - 1,
                },
              }
            : u
        ),
        programs: prev.programs.map((p) =>
          p.id === programId ? { ...p, isFeatured: true } : p
        ),
      };
    }

    return {
      ...prev,
      programs: prev.programs.map((p) =>
        p.id === programId ? { ...p, status: action } : p
      ),
    };
  });
}

export function reportVentureProgram(programId: string, reason: string) {
  const clean = reason.trim();
  if (!clean) return;
  updateStore((prev) => {
    const user = prev.currentUserId
      ? prev.users.find((u) => u.id === prev.currentUserId)
      : null;
    const prog = prev.programs.find((p) => p.id === programId);
    if (!prog) return prev;
    const report: ProgramReport = {
      id: `rep-${Date.now()}`,
      programId,
      programTitle: prog.title,
      reporterEmail: user?.email || "visitante@correo.co",
      reason: clean,
      status: "OPEN",
      createdAt: new Date().toISOString(),
    };
    return { ...prev, reports: [report, ...prev.reports] };
  });
}

export function markNotificationRead(id: string) {
  updateStore((prev) => ({
    ...prev,
    notifications: prev.notifications.map((n) =>
      n.id === id ? { ...n, isRead: true } : n
    ),
  }));
}

export function markAllNotificationsRead(userId: string) {
  updateStore((prev) => ({
    ...prev,
    notifications: prev.notifications.map((n) =>
      n.userId === userId ? { ...n, isRead: true } : n
    ),
  }));
}

export function adminVerifyAlly(allyUserId: string, isVerified: boolean) {
  updateStore((prev) => {
    const targetUser = prev.users.find((u) => u.id === allyUserId);
    const allyId = targetUser?.allyProfile?.id;
    return {
      ...prev,
      users: prev.users.map((u) =>
        u.id === allyUserId && u.allyProfile
          ? { ...u, allyProfile: { ...u.allyProfile, isVerified } }
          : u
      ),
      programs: allyId
        ? prev.programs.map((p) =>
            p.ally.id === allyId
              ? { ...p, ally: { ...p.ally, isVerified } }
              : p
          )
        : prev.programs,
    };
  });
}

export function adminToggleUserActive(userId: string, isActive: boolean) {
  updateStore((prev) => ({
    ...prev,
    users: prev.users.map((u) =>
      u.id === userId ? { ...u, isActive } : u
    ),
  }));
}

export function adminResolveReport(
  reportId: string,
  action: "RESOLVED" | "DISMISSED",
  closeProgram = false
) {
  updateStore((prev) => {
    const rep = prev.reports.find((r) => r.id === reportId);
    return {
      ...prev,
      reports: prev.reports.map((r) =>
        r.id === reportId ? { ...r, status: action } : r
      ),
      programs:
        closeProgram && rep
          ? prev.programs.map((p) =>
              p.id === rep.programId ? { ...p, status: "CLOSED" } : p
            )
          : prev.programs,
    };
  });
}

export function inviteVentureToProgram(ventureOwnerId: string, ventureName: string, allyName: string) {
  updateStore((prev) => ({
    ...prev,
    notifications: [
      {
        id: `notif-invite-${Date.now()}`,
        userId: ventureOwnerId,
        title: "Invitación de Aliado SAI",
        body: `${allyName} revisó tu proyecto '${ventureName}' y te invita a postularte a sus convocatorias activas.`,
        link: "/",
        isRead: false,
        createdAt: new Date().toISOString(),
      },
      ...prev.notifications,
    ],
  }));
}

