"use client";

import Link from "next/link";
import { ShieldAlert, ShieldCheck, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import {
  adminResolveReport,
  adminToggleUserActive,
  adminVerifyAlly,
  useEmprendimientoStore,
} from "@/lib/emprendimiento-store";

export default function AdminDashboardPage() {
  const { state, currentUser } = useEmprendimientoStore();

  if (!currentUser || currentUser.role !== "ADMIN") {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="mx-auto max-w-xl flex-1 px-4 py-12 text-center space-y-4">
          <h1 className="text-xl font-bold text-slate-900">
            Acceso exclusivo de Coordinación Fundación SAI
          </h1>
          <Link
            href="/login"
            className="inline-block rounded-full bg-[#f26b44] px-5 py-2.5 text-xs font-bold text-white"
          >
            Iniciar sesión como Admin SAI
          </Link>
        </main>
        <HomeFooter />
      </div>
    );
  }

  const allies = state.users.filter((u) => u.role === "ALLY" && u.allyProfile);
  const entrepreneursCount = state.users.filter((u) => u.role === "ENTREPRENEUR").length;
  const activePrograms = state.programs.filter((p) => p.status === "PUBLISHED").length;
  const zeroCapCount = state.programs.filter(
    (p) => p.status === "PUBLISHED" && p.noInitialCapitalRequired
  ).length;
  const fundedCount = state.applications.filter((a) => a.status === "FUNDED").length;

  const kpis = [
    { label: "Usuarios", val: state.users.length },
    { label: "Emprendedores", val: entrepreneursCount },
    { label: "Proyectos", val: state.ventures.length },
    { label: "Aliados", val: allies.length },
    { label: "Verificados", val: allies.filter((a) => a.allyProfile?.isVerified).length },
    { label: "Convocatorias", val: activePrograms },
    { label: "Sin capital $0", val: zeroCapCount },
    { label: "Financiados", val: fundedCount },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Administración y Moderación · SAI Emprendimiento
          </h1>
          <p className="text-sm text-slate-600">
            Verifica incubadoras y aliados en Colombia, modera reportes y supervisa métricas del ecosistema.
          </p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {kpis.map((k) => (
            <div
              key={k.label}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
            >
              <span className="text-xs font-medium text-slate-500">{k.label}</span>
              <p className="mt-1 text-2xl font-bold text-[#f26b44]">{k.val}</p>
            </div>
          ))}
        </div>

        {/* Verificación de Aliados */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <ShieldCheck className="h-5 w-5 text-[#f26b44]" /> Verificación de Aliados e Incubadoras
          </h2>
          <div className="space-y-3">
            {allies.map((u) => {
              const ally = u.allyProfile!;
              return (
                <div
                  key={u.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 text-xs"
                >
                  <div>
                    <p className="font-bold text-sm text-slate-900">{ally.name}</p>
                    <p className="text-slate-600">
                      NIT: {ally.nit || "No registrado"} · {ally.city}, {ally.department} ·{" "}
                      {u.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => adminVerifyAlly(u.id, !ally.isVerified)}
                    className={`rounded-full px-4 py-1.5 font-bold ${
                      ally.isVerified
                        ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                        : "bg-[#f26b44] text-white"
                    }`}
                  >
                    {ally.isVerified ? "Verificado ✓ (Revocar)" : "Aprobar verificación"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Reportes */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <ShieldAlert className="h-5 w-5 text-[#f26b44]" /> Reportes de convocatorias ({state.reports.length})
          </h2>
          {state.reports.length === 0 ? (
            <p className="text-xs text-slate-500">No hay reportes pendientes.</p>
          ) : (
            <div className="space-y-3">
              {state.reports.map((rep) => (
                <div
                  key={rep.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">{rep.programTitle}</p>
                    <p className="text-slate-600 mt-0.5">
                      Motivo: {rep.reason} · Reportado por: {rep.reporterEmail}
                    </p>
                  </div>
                  {rep.status === "OPEN" ? (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => adminResolveReport(rep.id, "RESOLVED", true)}
                        className="rounded-lg bg-red-600 px-3 py-1.5 font-semibold text-white"
                      >
                        Cerrar convocatoria
                      </button>
                      <button
                        type="button"
                        onClick={() => adminResolveReport(rep.id, "DISMISSED", false)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 font-semibold text-slate-700"
                      >
                        Descartar reporte
                      </button>
                    </div>
                  ) : (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 font-bold text-slate-600">
                      {rep.status}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Usuarios */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Users className="h-5 w-5 text-[#4da1d6]" /> Gestión de cuentas
          </h2>
          <div className="space-y-2">
            {state.users.map((u) => (
              <div
                key={u.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-xs"
              >
                <div>
                  <span className="font-bold text-slate-900">{u.name}</span>{" "}
                  <span className="text-slate-500">({u.email})</span> ·{" "}
                  <span className="font-semibold text-[#f26b44]">{u.role}</span>
                </div>
                {u.id !== currentUser.id && (
                  <button
                    type="button"
                    onClick={() => adminToggleUserActive(u.id, !u.isActive)}
                    className={`rounded-lg border px-3 py-1 font-semibold ${
                      u.isActive
                        ? "border-slate-300 text-slate-700 hover:border-red-300 hover:text-red-600"
                        : "border-emerald-300 bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {u.isActive ? "Suspender" : "Reactivar"}
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
