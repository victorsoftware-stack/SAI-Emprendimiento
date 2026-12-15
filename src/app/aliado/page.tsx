"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Copy,
  MessageSquare,
  Pause,
  Play,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import {
  COLOMBIA_DEPARTMENTS,
  DEPARTMENT_NAMES,
  formatCop,
  VENTURE_APP_STATUS_LABELS,
  VENTURE_SECTORS,
} from "@/lib/colombia";
import {
  schedulePitchSession,
  sendAppMessage,
  updateAllyProfile,
  updateAllyProgram,
  updateApplicationEvaluation,
  useEmprendimientoStore,
  type StoreUser,
  type VentureApplication,
} from "@/lib/emprendimiento-store";

export default function AllyDashboardPage() {
  const { state, currentUser } = useEmprendimientoStore();

  if (!currentUser || currentUser.role !== "ALLY" || !currentUser.allyProfile) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="mx-auto max-w-4xl flex-1 px-4 py-12 text-center space-y-4">
          <h1 className="text-2xl font-bold text-slate-900">
            Panel de Aliados e Incubadoras
          </h1>
          <p className="text-sm text-slate-600">
            Inicia sesión con una cuenta de Aliado / Incubadora para publicar convocatorias, revisar planes de negocio y agendar sesiones de pitch.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              href="/login"
              className="rounded-full bg-[#f26b44] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Iniciar sesión (tiene demo de Aliado)
            </Link>
            <Link
              href="/registro?tipo=aliado"
              className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700"
            >
              Registrar organización aliada
            </Link>
          </div>
        </main>
        <HomeFooter />
      </div>
    );
  }

  return (
    <AllyDashboardContent
      key={currentUser.id}
      currentUser={currentUser}
      allyProfile={currentUser.allyProfile}
      allPrograms={state.programs}
      allApplications={state.applications}
    />
  );
}

function AllyDashboardContent({
  currentUser,
  allyProfile,
  allPrograms,
  allApplications,
}: {
  currentUser: StoreUser;
  allyProfile: NonNullable<StoreUser["allyProfile"]>;
  allPrograms: ReturnType<typeof useEmprendimientoStore>["state"]["programs"];
  allApplications: VentureApplication[];
}) {
  const [profileForm, setProfileForm] = useState(allyProfile);
  const [savedMsg, setSavedMsg] = useState("");
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [msgText, setMsgText] = useState("");
  const [pitchDate, setPitchDate] = useState("2026-12-22T15:00");
  const [pitchLink, setPitchLink] = useState("https://meet.google.com/sai-pitch");
  const [pitchNotes, setPitchNotes] = useState("Presenta tu Lean Canvas y punto de equilibrio en 5 minutos.");

  const myPrograms = allPrograms.filter((p) => p.ally.id === allyProfile.id);
  const myProgramIds = new Set(myPrograms.map((p) => p.id));
  const myApps = allApplications.filter((a) => myProgramIds.has(a.programId));
  const selectedApp = myApps.find((a) => a.id === selectedAppId) || myApps[0] || null;

  const cities = COLOMBIA_DEPARTMENTS[profileForm.department] || [];

  function handleSaveAlly(e: React.FormEvent) {
    e.preventDefault();
    updateAllyProfile(profileForm);
    setSavedMsg("Perfil de organización aliada actualizado.");
    setTimeout(() => setSavedMsg(""), 3000);
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 space-y-8">
        {/* Cabecera */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold text-slate-900">
                {allyProfile.name}
              </h1>
              {allyProfile.isVerified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" /> Aliado Verificado SAI
                </span>
              ) : (
                <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-bold text-amber-700">
                  En verificación por Admin SAI
                </span>
              )}
              <span className="rounded-full bg-[#fff7ed] border border-orange-200 px-2.5 py-0.5 text-xs font-bold text-[#f26b44]">
                Plan {allyProfile.plan} · {allyProfile.featuredCredits} créditos destacados
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Responsable: {currentUser.name} · {allyProfile.city}, {allyProfile.department}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/aliado/proyectos"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-[#f26b44]"
            >
              <Users className="h-4 w-4 text-[#4da1d6]" /> Explorar proyectos
            </Link>
            <Link
              href="/aliado/planes"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-[#f26b44]"
            >
              <Sparkles className="h-4 w-4 text-[#f26b44]" /> Planes SAI
            </Link>
            <Link
              href="/aliado/convocatorias/nueva"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f26b44] px-5 py-2 text-xs font-bold text-white hover:bg-[#dc552e]"
            >
              <Plus className="h-4 w-4" /> Publicar convocatoria
            </Link>
          </div>
        </div>

        {/* Convocatorias publicadas */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Mis convocatorias y mentorías ({myPrograms.length})
          </h2>
          {myPrograms.length === 0 ? (
            <p className="text-sm text-slate-500">
              Aún no has publicado convocatorias. Crea la primera para recibir proyectos validados.
            </p>
          ) : (
            <div className="space-y-3">
              {myPrograms.map((p) => {
                const count = myApps.filter((a) => a.programId === p.id).length;
                return (
                  <div
                    key={p.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/programas/${p.id}`}
                          className="font-bold text-slate-900 hover:text-[#f26b44]"
                        >
                          {p.title}
                        </Link>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                          {p.status}
                        </span>
                        {p.isFeatured && (
                          <span className="rounded-full bg-[#f26b44] px-2 py-0.5 text-[11px] font-bold text-white">
                            Destacada
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        {p.city}, {p.department} · {p.modality} · {count} postulaciones recibidas
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateAllyProgram(
                            p.id,
                            p.status === "PUBLISHED" ? "PAUSED" : "PUBLISHED"
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#f26b44]"
                      >
                        {p.status === "PUBLISHED" ? (
                          <>
                            <Pause className="h-3.5 w-3.5" /> Pausar
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" /> Reactivar
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => updateAllyProgram(p.id, "duplicate")}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#4da1d6]"
                      >
                        <Copy className="h-3.5 w-3.5" /> Duplicar
                      </button>
                      {!p.isFeatured && allyProfile.featuredCredits > 0 && (
                        <button
                          type="button"
                          onClick={() => updateAllyProgram(p.id, "feature")}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#fff7ed] border border-orange-200 px-3 py-1.5 text-xs font-semibold text-[#f26b44]"
                        >
                          <Sparkles className="h-3.5 w-3.5" /> Destacar
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Embudo de Evaluación de Emprendimientos */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Emprendimientos postulados ({myApps.length})
            </h2>
            {myApps.length === 0 ? (
              <p className="text-xs text-slate-500">
                No hay proyectos postulados todavía.
              </p>
            ) : (
              <div className="space-y-2">
                {myApps.map((app) => {
                  const active = selectedApp?.id === app.id;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => setSelectedAppId(app.id)}
                      className={`w-full text-left rounded-xl border p-3.5 transition-colors ${
                        active
                          ? "border-[#f26b44] bg-[#fff7ed]/60"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-slate-900">
                          {app.ventureSnapshot.name}
                        </span>
                        <span className="rounded-full bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-[#f26b44]">
                          {VENTURE_APP_STATUS_LABELS[app.status]}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        {app.applicantName} · {app.ventureSnapshot.city} ·{" "}
                        {app.ventureSnapshot.stage}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
            {!selectedApp ? (
              <p className="text-sm text-slate-500">
                Selecciona un emprendimiento para revisar su Lean Canvas, finanzas y agendar pitch.
              </p>
            ) : (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {selectedApp.ventureSnapshot.name}
                    </h3>
                    <p className="text-xs text-slate-600">
                      Fundador: {selectedApp.applicantName} ({selectedApp.applicantEmail}) ·{" "}
                      {selectedApp.ventureSnapshot.sector}
                    </p>
                  </div>
                  <select
                    value={selectedApp.status}
                    onChange={(e) =>
                      updateApplicationEvaluation(selectedApp.id, {
                        status: e.target.value as VentureApplication["status"],
                      })
                    }
                    className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold"
                  >
                    {Object.entries(VENTURE_APP_STATUS_LABELS).map(([k, lbl]) => (
                      <option key={k} value={k}>
                        {lbl}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Snapshot financiero y Lean Canvas */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <span className="font-bold text-slate-700">Problema & Propuesta de valor</span>
                    <p className="mt-1 text-slate-600">{selectedApp.ventureSnapshot.problem}</p>
                    <p className="mt-1 text-slate-700 font-medium">
                      {selectedApp.ventureSnapshot.valueProposition}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#fff7ed]/60 border border-orange-200 p-3">
                    <span className="font-bold text-[#f26b44]">Cifras declaradas (COP)</span>
                    <p className="mt-1 text-slate-700">
                      Inversión: {formatCop(selectedApp.ventureSnapshot.initialInvestmentCop)}
                    </p>
                    <p className="text-slate-700">
                      Precio: {formatCop(selectedApp.ventureSnapshot.unitPriceCop)} | Costo c/u:{" "}
                      {formatCop(selectedApp.ventureSnapshot.unitVariableCostCop)}
                    </p>
                  </div>
                </div>

                {selectedApp.coverPitch && (
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs">
                    <span className="font-bold text-slate-700">Pitch del emprendedor:</span>
                    <p className="mt-1 text-slate-600">{selectedApp.coverPitch}</p>
                  </div>
                )}

                {/* Calificación y notas */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Calificación del comité (1-5)
                    </label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() =>
                            updateApplicationEvaluation(selectedApp.id, { rating: star })
                          }
                          className={`rounded-lg border p-1.5 ${
                            (selectedApp.rating || 0) >= star
                              ? "border-amber-300 bg-amber-50 text-amber-500"
                              : "border-slate-200 text-slate-300"
                          }`}
                        >
                          <Star className="h-4 w-4 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Nota privada del mentor
                    </label>
                    <input
                      type="text"
                      value={selectedApp.evaluatorNotes}
                      onChange={(e) =>
                        updateApplicationEvaluation(selectedApp.id, {
                          evaluatorNotes: e.target.value,
                        })
                      }
                      placeholder="Observaciones internas..."
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                {/* Agendar sesión Pitch */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
                  <p className="flex items-center gap-1.5 font-bold text-slate-800">
                    <Calendar className="h-4 w-4 text-[#f26b44]" /> Proponer sesión Pitch / Mentoría
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <input
                      type="datetime-local"
                      value={pitchDate}
                      onChange={(e) => setPitchDate(e.target.value)}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5"
                    />
                    <input
                      type="text"
                      value={pitchLink}
                      onChange={(e) => setPitchLink(e.target.value)}
                      placeholder="Enlace Meet/Zoom o dirección"
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        schedulePitchSession(selectedApp.id, {
                          scheduledAt: new Date(pitchDate).toISOString(),
                          modality: "Virtual",
                          locationOrLink: pitchLink,
                          notes: pitchNotes,
                        })
                      }
                      className="rounded-lg bg-[#f26b44] px-3 py-1.5 font-semibold text-white hover:bg-[#dc552e]"
                    >
                      Enviar invitación Pitch
                    </button>
                  </div>
                  <input
                    type="text"
                    value={pitchNotes}
                    onChange={(e) => setPitchNotes(e.target.value)}
                    placeholder="Indicaciones para la sesión..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5"
                  />
                </div>

                {/* Mensajería */}
                <div className="space-y-2 text-xs">
                  <p className="flex items-center gap-1.5 font-bold text-slate-700">
                    <MessageSquare className="h-4 w-4 text-[#4da1d6]" /> Chat con el emprendedor
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={msgText}
                      onChange={(e) => setMsgText(e.target.value)}
                      placeholder="Escribe retroalimentación para el emprendedor..."
                      className="flex-1 rounded-xl border border-slate-300 px-3 py-2"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        sendAppMessage(selectedApp.id, msgText);
                        setMsgText("");
                      }}
                      className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-[#f26b44]"
                    >
                      <Send className="h-3.5 w-3.5" /> Enviar
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Perfil institucional del aliado */}
        <form
          onSubmit={handleSaveAlly}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
        >
          <h2 className="text-lg font-bold text-slate-900">
            Perfil público de tu organización aliada
          </h2>
          {savedMsg && (
            <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-800">
              {savedMsg}
            </p>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Nombre</label>
              <input
                type="text"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">NIT</label>
              <input
                type="text"
                value={profileForm.nit}
                onChange={(e) => setProfileForm({ ...profileForm, nit: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Enfoque</label>
              <select
                value={profileForm.sector}
                onChange={(e) => setProfileForm({ ...profileForm, sector: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                {VENTURE_SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Departamento</label>
              <select
                value={profileForm.department}
                onChange={(e) => {
                  const dep = e.target.value;
                  const list = COLOMBIA_DEPARTMENTS[dep] || [];
                  setProfileForm({
                    ...profileForm,
                    department: dep,
                    city: list[0] || "",
                  });
                }}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                {DEPARTMENT_NAMES.map((dep) => (
                  <option key={dep} value={dep}>
                    {dep}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Ciudad</label>
              <select
                value={profileForm.city}
                onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Sitio web</label>
              <input
                type="url"
                value={profileForm.website}
                onChange={(e) => setProfileForm({ ...profileForm, website: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block font-semibold text-slate-700 mb-1">Descripción</label>
              <textarea
                rows={2}
                value={profileForm.description}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, description: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            className="rounded-full bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-[#f26b44]"
          >
            Guardar perfil aliado
          </button>
        </form>
      </main>
      <HomeFooter />
    </div>
  );
}
