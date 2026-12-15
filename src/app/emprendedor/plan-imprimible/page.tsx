"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FORMALIZATION_STEPS, formatCop } from "@/lib/colombia";
import { calculateFinancialViability } from "@/lib/match";
import { useEmprendimientoStore } from "@/lib/emprendimiento-store";

export default function PrintableBusinessPlanPage() {
  const { activeVenture } = useEmprendimientoStore();

  const viability = calculateFinancialViability({
    initialInvestment: activeVenture.initialInvestmentCop,
    monthlyFixedCosts: activeVenture.monthlyFixedCostsCop,
    unitVariableCost: activeVenture.unitVariableCostCop,
    unitPrice: activeVenture.unitPriceCop,
    monthlyTargetUnits: activeVenture.monthlyTargetUnits,
  });

  return (
    <div className="min-h-screen bg-slate-100 pb-12 print:bg-white print:pb-0">
      <div className="print:hidden">
        <Navbar />
      </div>

      <div className="mx-auto max-w-3xl px-4 pt-6 print:hidden flex items-center justify-between">
        <Link
          href="/emprendedor/mi-proyecto"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#f26b44]"
        >
          <ArrowLeft className="h-4 w-4" /> Volver a editar proyecto
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#f26b44] px-4 py-2 text-xs font-semibold text-white hover:bg-[#dc552e]"
        >
          <Printer className="h-4 w-4" /> Imprimir / Guardar como PDF
        </button>
      </div>

      <article className="mx-auto mt-4 max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm print:mt-0 print:border-0 print:shadow-none space-y-6">
        <header className="border-b-2 border-[#f26b44] pb-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#f26b44]">
            Plan Ejecutivo de Emprendimiento · Fundación SAI
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            {activeVenture.name}
          </h1>
          {activeVenture.tagline && (
            <p className="mt-1 text-sm font-medium text-slate-700">
              {activeVenture.tagline}
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
            <span>Líder: {activeVenture.ownerName}</span>
            <span>· Sector: {activeVenture.sector}</span>
            <span>· Etapa: {activeVenture.stage}</span>
            <span>
              · {activeVenture.city}, {activeVenture.department}
            </span>
            {activeVenture.whatsappOrPhone && (
              <span>· {activeVenture.whatsappOrPhone}</span>
            )}
          </div>
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
          <div className="rounded-xl bg-slate-50 p-3.5">
            <h2 className="font-bold uppercase tracking-wider text-[#f26b44]">
              Problema
            </h2>
            <p className="mt-1 text-slate-700 leading-relaxed">{activeVenture.problem}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5">
            <h2 className="font-bold uppercase tracking-wider text-[#f26b44]">
              Propuesta Única de Valor
            </h2>
            <p className="mt-1 text-slate-700 leading-relaxed">
              {activeVenture.valueProposition}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5">
            <h2 className="font-bold uppercase tracking-wider text-[#f26b44]">
              Segmento de Clientes y Canales
            </h2>
            <p className="mt-1 text-slate-700 leading-relaxed">
              {activeVenture.customerSegment}
            </p>
            <p className="mt-1 text-slate-600">Canales: {activeVenture.channels}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5">
            <h2 className="font-bold uppercase tracking-wider text-[#f26b44]">
              Solución y Ventaja Diferencial
            </h2>
            <p className="mt-1 text-slate-700 leading-relaxed">{activeVenture.solution}</p>
            <p className="mt-1 text-slate-600">Ventaja: {activeVenture.unfairAdvantage}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5">
            <h2 className="font-bold uppercase tracking-wider text-[#f26b44]">
              Ingresos y Costos
            </h2>
            <p className="mt-1 text-slate-700">{activeVenture.revenueStreams}</p>
            <p className="mt-1 text-slate-600">Costos: {activeVenture.costStructure}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5">
            <h2 className="font-bold uppercase tracking-wider text-[#f26b44]">
              Métricas y Equipo
            </h2>
            <p className="mt-1 text-slate-700">{activeVenture.keyMetrics}</p>
            <p className="mt-1 text-slate-600">Equipo: {activeVenture.teamSize}</p>
          </div>
        </section>

        <section className="rounded-xl border border-orange-200 bg-[#fff7ed]/60 p-4 text-xs space-y-2">
          <h2 className="font-bold uppercase tracking-wider text-[#f26b44]">
            Resumen Financiero Estimado (COP)
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div>
              <span className="text-slate-500">Inversión inicial</span>
              <p className="font-bold text-slate-900">
                {formatCop(activeVenture.initialInvestmentCop)}
              </p>
            </div>
            <div>
              <span className="text-slate-500">Precio / Margen c/u</span>
              <p className="font-bold text-slate-900">
                {formatCop(activeVenture.unitPriceCop)} ({viability.marginPercent}%)
              </p>
            </div>
            <div>
              <span className="text-slate-500">Equilibrio mensual</span>
              <p className="font-bold text-slate-900">
                {viability.breakEvenUnitsMonthly ?? "N/A"} uds
              </p>
            </div>
            <div>
              <span className="text-slate-500">Utilidad neta / mes</span>
              <p className="font-bold text-[#f26b44]">
                {formatCop(viability.monthlyNetProfit)}
              </p>
            </div>
          </div>
        </section>

        <section className="text-xs">
          <h2 className="font-bold uppercase tracking-wider text-slate-700">
            Avance de Formalización en Colombia ({activeVenture.completedLegalSteps.length}/
            {FORMALIZATION_STEPS.length})
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {FORMALIZATION_STEPS.map((st) => {
              const done = activeVenture.completedLegalSteps.includes(st.id);
              return (
                <span
                  key={st.id}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    done
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {done ? "✓" : "○"} {st.title}
                </span>
              );
            })}
          </div>
        </section>
      </article>
    </div>
  );
}
