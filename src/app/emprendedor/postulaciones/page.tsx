"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, MessageSquare, Send, Video } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import { VENTURE_APP_STATUS_LABELS } from "@/lib/colombia";
import {
  sendAppMessage,
  updatePitchStatus,
  useEmprendimientoStore,
  withdrawApplication,
} from "@/lib/emprendimiento-store";

const TIMELINE_STEPS = ["SENT", "VIEWED", "IN_REVIEW", "PITCH", "FINALIST", "FUNDED"];

export default function EntrepreneurApplicationsPage() {
  const { state, currentUser } = useEmprendimientoStore();
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  const apps = currentUser
    ? state.applications.filter((a) => a.applicantId === currentUser.id)
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Mis postulaciones a convocatorias
            </h1>
            <p className="text-sm text-slate-600">
              Sigue en tiempo real tus evaluaciones, mensajes de mentores y sesiones de pitch.
            </p>
          </div>
          <Link
            href="/"
            className="rounded-xl bg-[#f26b44] px-4 py-2 text-xs font-semibold text-white hover:bg-[#dc552e]"
          >
            Explorar convocatorias
          </Link>
        </div>

        {!currentUser ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-700">
              Inicia sesión como emprendedor para ver el seguimiento de tus postulaciones.
            </p>
            <Link
              href="/login"
              className="inline-block rounded-full bg-[#f26b44] px-5 py-2 text-xs font-semibold text-white"
            >
              Iniciar sesión
            </Link>
          </div>
        ) : apps.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-700">
              Aún no has postulado tu emprendimiento a ninguna convocatoria.
            </p>
            <Link
              href="/"
              className="inline-block rounded-full bg-[#f26b44] px-5 py-2 text-xs font-semibold text-white"
            >
              Ver convocatorias activas
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {apps.map((app) => {
              const program = state.programs.find((p) => p.id === app.programId);
              const currentStepIdx = TIMELINE_STEPS.indexOf(app.status);
              return (
                <article
                  key={app.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="rounded-full bg-[#fff7ed] border border-orange-200 px-2.5 py-0.5 text-[11px] font-bold text-[#f26b44]">
                        {VENTURE_APP_STATUS_LABELS[app.status] || app.status}
                      </span>
                      <Link
                        href={`/programas/${app.programId}`}
                        className="mt-2 block text-lg font-bold text-slate-900 hover:text-[#f26b44]"
                      >
                        {program?.title || "Convocatoria"}
                      </Link>
                      <p className="text-xs text-slate-600">
                        {program?.ally.name} · Proyecto postulado:{" "}
                        <strong>{app.ventureSnapshot.name}</strong>
                      </p>
                    </div>
                    {app.status !== "WITHDRAWN" && app.status !== "FUNDED" && (
                      <button
                        type="button"
                        onClick={() => withdrawApplication(app.id)}
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-red-300 hover:text-red-600"
                      >
                        Retirar postulación
                      </button>
                    )}
                  </div>

                  {/* Línea de tiempo */}
                  {app.status !== "WITHDRAWN" && app.status !== "DISCARDED" && (
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {TIMELINE_STEPS.map((step, idx) => {
                        const reached = currentStepIdx >= idx;
                        return (
                          <div
                            key={step}
                            className={`rounded-lg px-2 py-1.5 text-center text-[11px] font-semibold ${
                              reached
                                ? "bg-[#f26b44] text-white"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {VENTURE_APP_STATUS_LABELS[step]}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Sesiones de Pitch */}
                  {app.pitchSessions.length > 0 && (
                    <div className="rounded-xl border border-orange-200 bg-[#fff7ed]/60 p-4 space-y-2.5">
                      <p className="flex items-center gap-1.5 text-xs font-bold text-[#f26b44]">
                        <Calendar className="h-4 w-4" /> Sesiones de Pitch / Mentoría
                      </p>
                      {app.pitchSessions.map((ps) => (
                        <div
                          key={ps.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white p-3 text-xs border border-orange-100"
                        >
                          <div>
                            <p className="font-bold text-slate-900 flex items-center gap-1.5">
                              <Video className="h-3.5 w-3.5 text-[#4da1d6]" />
                              {ps.modality} ·{" "}
                              {new Date(ps.scheduledAt).toLocaleString("es-CO")}
                            </p>
                            <p className="text-slate-600 mt-0.5">{ps.locationOrLink}</p>
                            {ps.notes && (
                              <p className="text-slate-500 mt-0.5">{ps.notes}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {ps.status === "PROPOSED" ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updatePitchStatus(app.id, ps.id, "CONFIRMED")
                                  }
                                  className="rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700"
                                >
                                  Confirmar asistencia
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updatePitchStatus(
                                      app.id,
                                      ps.id,
                                      "RESCHEDULE_REQUESTED"
                                    )
                                  }
                                  className="rounded-lg border border-slate-300 px-3 py-1.5 font-semibold text-slate-700"
                                >
                                  Solicitar otro horario
                                </button>
                              </>
                            ) : (
                              <span className="rounded-full bg-slate-100 px-2.5 py-1 font-bold text-slate-700">
                                {ps.status === "CONFIRMED"
                                  ? "Confirmada"
                                  : ps.status === "RESCHEDULE_REQUESTED"
                                  ? "Reprogramación solicitada"
                                  : ps.status}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Mensajería con el mentor / aliado */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <MessageSquare className="h-4 w-4 text-[#4da1d6]" /> Mensajes con el evaluador / mentor
                    </p>
                    {app.messages.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        Cuando el aliado envíe comentarios o preguntas sobre tu proyecto aparecerán aquí.
                      </p>
                    ) : (
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {app.messages.map((m) => (
                          <div
                            key={m.id}
                            className="rounded-lg bg-white p-2.5 text-xs border border-slate-100"
                          >
                            <div className="flex justify-between font-semibold text-slate-800">
                              <span>{m.senderName}</span>
                              <span className="text-[11px] font-normal text-slate-400">
                                {new Date(m.createdAt).toLocaleDateString("es-CO")}
                              </span>
                            </div>
                            <p className="mt-1 text-slate-600">{m.content}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={replyText[app.id] || ""}
                        onChange={(e) =>
                          setReplyText({ ...replyText, [app.id]: e.target.value })
                        }
                        placeholder="Escribe un mensaje al aliado o mentor..."
                        className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#f26b44] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          sendAppMessage(app.id, replyText[app.id] || "");
                          setReplyText({ ...replyText, [app.id]: "" });
                        }}
                        className="inline-flex items-center gap-1 rounded-xl bg-[#f26b44] px-4 py-2 text-xs font-semibold text-white hover:bg-[#dc552e]"
                      >
                        <Send className="h-3.5 w-3.5" /> Enviar
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
      <HomeFooter />
    </div>
  );
}
