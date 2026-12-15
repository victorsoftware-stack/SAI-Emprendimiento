"use client";

import { useState } from "react";
import Link from "next/link";
import { BellPlus, Bookmark, Trash2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import {
  DEPARTMENT_NAMES,
  SUPPORT_MODALITIES,
  VENTURE_SECTORS,
  VENTURE_STAGES,
} from "@/lib/colombia";
import {
  createVentureAlert,
  deleteVentureAlert,
  toggleSavedProgram,
  useEmprendimientoStore,
} from "@/lib/emprendimiento-store";

export default function SavedAndAlertsPage() {
  const { state, currentUser, savedIds } = useEmprendimientoStore();
  const [keyword, setKeyword] = useState("");
  const [department, setDepartment] = useState("");
  const [modality, setModality] = useState("");
  const [stage, setStage] = useState("");
  const [sector, setSector] = useState("");

  const savedPrograms = state.programs.filter((p) => savedIds.includes(p.id));
  const userKey = currentUser?.id || "guest";
  const myAlerts = state.alerts.filter((a) => a.userId === userKey);

  function handleCreateAlert(e: React.FormEvent) {
    e.preventDefault();
    createVentureAlert({ keyword, department, modality, stage, sector });
    setKeyword("");
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 space-y-8">
        {/* Convocatorias Guardadas */}
        <section>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
            <Bookmark className="h-6 w-6 text-[#f26b44]" /> Convocatorias guardadas
          </h1>
          {savedPrograms.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              No tienes convocatorias guardadas todavía.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {savedPrograms.map((prog) => (
                <div
                  key={prog.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
                >
                  <div>
                    <Link
                      href={`/programas/${prog.id}`}
                      className="font-bold text-slate-900 hover:text-[#f26b44]"
                    >
                      {prog.title}
                    </Link>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {prog.ally.name} · {prog.city} ({prog.modality})
                    </p>
                    <p className="text-xs font-semibold text-[#f26b44] mt-1">
                      {prog.fundingLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSavedProgram(prog.id)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    title="Quitar de guardados"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Alertas de nuevas convocatorias */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <BellPlus className="h-5 w-5 text-[#f26b44]" /> Alertas de capital semilla y mentorías
          </h2>
          <form onSubmit={handleCreateAlert} className="grid grid-cols-1 gap-3 sm:grid-cols-5">
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Palabra clave (ej. Fondo Emprender)"
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
            >
              <option value="">Cualquier departamento</option>
              {DEPARTMENT_NAMES.map((dep) => (
                <option key={dep} value={dep}>
                  {dep}
                </option>
              ))}
            </select>
            <select
              value={modality}
              onChange={(e) => setModality(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
            >
              <option value="">Cualquier modalidad</option>
              {SUPPORT_MODALITIES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
            >
              <option value="">Cualquier etapa</option>
              {VENTURE_STAGES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
            >
              <option value="">Cualquier sector</option>
              {VENTURE_SECTORS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="sm:col-span-5 rounded-full bg-[#f26b44] py-2.5 text-xs font-bold text-white hover:bg-[#dc552e]"
            >
              Guardar alerta de oportunidades
            </button>
          </form>

          {myAlerts.length > 0 && (
            <div className="space-y-2 pt-2">
              {myAlerts.map((al) => (
                <div
                  key={al.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-800">
                      {al.keyword || "Todas las convocatorias"}
                    </span>
                    <span className="text-slate-500">
                      {" "}
                      · {al.department || "Toda Colombia"} ·{" "}
                      {al.modality || "Todas las modalidades"} ·{" "}
                      {al.stage || "Cualquier etapa"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteVentureAlert(al.id)}
                    className="text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
