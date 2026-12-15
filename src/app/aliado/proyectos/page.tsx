"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Send, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import {
  DEPARTMENT_NAMES,
  formatCop,
  VENTURE_SECTORS,
  VENTURE_STAGES,
} from "@/lib/colombia";
import {
  inviteVentureToProgram,
  useEmprendimientoStore,
} from "@/lib/emprendimiento-store";

export default function DiscoverVenturesPage() {
  const { state, currentUser } = useEmprendimientoStore();
  const [department, setDepartment] = useState("");
  const [sector, setSector] = useState("");
  const [stage, setStage] = useState("");
  const [invitedIds, setInvitedIds] = useState<string[]>([]);

  const publicVentures = state.ventures.filter((v) => {
    if (!v.isPublic) return false;
    if (department && v.department !== department) return false;
    if (sector && v.sector !== sector) return false;
    if (stage && v.stage !== stage) return false;
    return true;
  });

  function handleInvite(ventureId: string, ownerId: string, ventureName: string) {
    const allyName = currentUser?.allyProfile?.name || "Aliado Fundación SAI";
    inviteVentureToProgram(ownerId, ventureName, allyName);
    setInvitedIds((prev) => [...prev, ventureId]);
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              href="/aliado"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#f26b44]"
            >
              <ArrowLeft className="h-4 w-4" /> Volver al Panel Aliado
            </Link>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              Directorio de Proyectos Emprendedores
            </h1>
            <p className="text-sm text-slate-600">
              Descubre emprendimientos públicos en Colombia con Lean Canvas y finanzas modeladas para invitarlos a tu convocatoria.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-3 text-xs">
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2"
          >
            <option value="">Todos los departamentos</option>
            {DEPARTMENT_NAMES.map((dep) => (
              <option key={dep} value={dep}>
                {dep}
              </option>
            ))}
          </select>
          <select
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2"
          >
            <option value="">Todos los sectores</option>
            {VENTURE_SECTORS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2"
          >
            <option value="">Todas las etapas</option>
            {VENTURE_STAGES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {publicVentures.map((v) => {
            const invited = invitedIds.includes(v.id);
            return (
              <article
                key={v.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="rounded-full bg-[#fff7ed] border border-orange-200 px-2.5 py-0.5 text-[11px] font-bold text-[#f26b44]">
                      {v.stage}
                    </span>
                    <h2 className="mt-1.5 text-lg font-bold text-slate-900">{v.name}</h2>
                    <p className="text-xs text-slate-600">{v.tagline}</p>
                  </div>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                    {v.sector}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{v.valueProposition}</p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#f26b44]" />
                    {v.city}, {v.department}
                  </span>
                  <span>· Inversión base: {formatCop(v.initialInvestmentCop)}</span>
                </div>
                <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-600">
                    Líder: {v.ownerName}
                  </span>
                  {currentUser?.role === "ALLY" ? (
                    <button
                      type="button"
                      disabled={invited}
                      onClick={() => handleInvite(v.id, v.ownerId, v.name)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#f26b44] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#dc552e] disabled:bg-emerald-600"
                    >
                      {invited ? (
                        <>
                          <Sparkles className="h-3.5 w-3.5" /> Invitación enviada
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" /> Invitar a convocatoria
                        </>
                      )}
                    </button>
                  ) : (
                    <Link
                      href="/login"
                      className="text-xs font-semibold text-[#f26b44] hover:underline"
                    >
                      Inicia como Aliado para invitar →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
