"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import { ALLY_PLANS, formatCop } from "@/lib/colombia";
import {
  updateAllyProfile,
  useEmprendimientoStore,
} from "@/lib/emprendimiento-store";

export default function AllyPlansPage() {
  const { currentUser } = useEmprendimientoStore();
  const [feedback, setFeedback] = useState("");

  function activatePlan(planId: "FREE" | "ALLY" | "PRO", credits: number, badge: boolean) {
    if (!currentUser || currentUser.role !== "ALLY") {
      setFeedback("Inicia sesión con una cuenta de Aliado / Incubadora para activar un plan.");
      return;
    }
    updateAllyProfile({
      plan: planId,
      featuredCredits: credits,
      isAllyBadge: badge,
    });
    setFeedback(`Plan ${planId} activado en modo demo institucional.`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 space-y-8">
        <Link
          href="/aliado"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#f26b44]"
        >
          <ArrowLeft className="h-4 w-4" /> Volver al Panel Aliado
        </Link>

        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-[#fff7ed] px-3 py-1 text-xs font-bold text-[#f26b44]">
            <Sparkles className="h-3.5 w-3.5" /> Sostenibilidad Social · Fundación SAI
          </span>
          <h1 className="text-3xl font-bold text-slate-900">
            Planes para Incubadoras, Fondos y Mentores Aliados
          </h1>
          <p className="text-sm text-slate-600">
            Los emprendedores siempre acceden 100% gratis. Los planes institucionales financian herramientas de IA y mentorías juveniles en Colombia.
          </p>
        </div>

        {feedback && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center text-xs font-semibold text-emerald-800">
            {feedback}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ALLY_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 shadow-xs ${
                "recommended" in plan && plan.recommended
                  ? "border-[#f26b44] bg-white ring-2 ring-[#f26b44]/20"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div>
                <h2 className="text-lg font-bold text-slate-900">{plan.name}</h2>
                <p className="mt-2 text-2xl font-extrabold text-[#f26b44]">
                  {plan.priceCop === 0 ? "Gratis" : formatCop(plan.priceCop)}
                  <span className="text-xs font-normal text-slate-500">
                    {" "}
                    {plan.period}
                  </span>
                </p>
                <ul className="mt-5 space-y-2.5 text-xs text-slate-700">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#f26b44] mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() =>
                  activatePlan(plan.id, plan.featuredCredits, plan.allyBadge)
                }
                className="mt-6 w-full rounded-full bg-[#f26b44] py-2.5 text-xs font-bold text-white hover:bg-[#dc552e]"
              >
                Elegir {plan.name}
              </button>
            </div>
          ))}
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
