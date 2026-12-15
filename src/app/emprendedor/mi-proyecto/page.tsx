"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileCheck2,
  FileText,
  Layers,
  Lightbulb,
  Printer,
  Rocket,
  Save,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import {
  COLOMBIA_DEPARTMENTS,
  DEPARTMENT_NAMES,
  FORMALIZATION_STEPS,
  formatCop,
  VENTURE_SECTORS,
  VENTURE_STAGES,
} from "@/lib/colombia";
import {
  calculateFinancialViability,
  calculateVentureCompleteness,
  type AiVenturePlan,
} from "@/lib/match";
import {
  saveActiveVenture,
  useEmprendimientoStore,
  type VentureProject,
} from "@/lib/emprendimiento-store";

type StudioTab = "ai" | "canvas" | "simulator" | "legal";

type AiProgramRec = {
  id: string;
  title: string;
  city: string;
  department: string;
  modality: string;
  allyName: string;
  fundingLabel: string;
  matchScore: number;
};

function VentureStudioInner() {
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab");
  const initialTab: StudioTab =
    rawTab === "ai" ||
    rawTab === "canvas" ||
    rawTab === "simulator" ||
    rawTab === "legal"
      ? rawTab
      : "canvas";

  const { currentUser, activeVenture } = useEmprendimientoStore();

  return (
    <VentureStudioForm
      key={`${activeVenture.id}-${activeVenture.updatedAt}`}
      initialVenture={activeVenture}
      initialTab={initialTab}
      isGuest={!currentUser}
    />
  );
}

function VentureStudioForm({
  initialVenture,
  initialTab,
  isGuest,
}: {
  initialVenture: VentureProject;
  initialTab: StudioTab;
  isGuest: boolean;
}) {
  const [tab, setTab] = useState<StudioTab>(initialTab);
  const [form, setForm] = useState<VentureProject>(initialVenture);
  const [savedNotice, setSavedNotice] = useState("");
  const [copiedPitch, setCopiedPitch] = useState(false);

  // AI Copilot state
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [aiPlan, setAiPlan] = useState<AiVenturePlan | null>(null);
  const [aiRecs, setAiRecs] = useState<AiProgramRec[]>([]);
  const [aiMode, setAiMode] = useState<"gemini" | "smart-local" | null>(null);

  const cities = COLOMBIA_DEPARTMENTS[form.department] || [];

  const completeness = calculateVentureCompleteness({
    name: form.name,
    tagline: form.tagline,
    sector: form.sector,
    stage: form.stage,
    department: form.department,
    city: form.city,
    problem: form.problem,
    customerSegment: form.customerSegment,
    valueProposition: form.valueProposition,
    solution: form.solution,
    channels: form.channels,
    revenueStreams: form.revenueStreams,
    costStructure: form.costStructure,
    keyMetrics: form.keyMetrics,
    unfairAdvantage: form.unfairAdvantage,
    unitPrice: form.unitPriceCop,
    unitVariableCost: form.unitVariableCostCop,
  });

  const viability = calculateFinancialViability({
    initialInvestment: form.initialInvestmentCop,
    monthlyFixedCosts: form.monthlyFixedCostsCop,
    unitVariableCost: form.unitVariableCostCop,
    unitPrice: form.unitPriceCop,
    monthlyTargetUnits: form.monthlyTargetUnits,
  });

  function persistForm(nextForm: VentureProject, msg = "¡Proyecto guardado en tu navegador!") {
    setForm(nextForm);
    saveActiveVenture(nextForm);
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(""), 3200);
  }

  function handleSaveSubmit(e: React.FormEvent) {
    e.preventDefault();
    persistForm(form);
  }

  function handleDepartmentChange(dep: string) {
    const list = COLOMBIA_DEPARTMENTS[dep] || [];
    setForm((prev) => ({
      ...prev,
      department: dep,
      city: list[0] || "",
    }));
  }

  function toggleLegalStep(stepId: string) {
    const exists = form.completedLegalSteps.includes(stepId);
    const nextSteps = exists
      ? form.completedLegalSteps.filter((id) => id !== stepId)
      : [...form.completedLegalSteps, stepId];
    const nextForm = { ...form, completedLegalSteps: nextSteps };
    persistForm(nextForm, "Progreso de ruta legal actualizado.");
  }

  async function handleAiAnalyze(e: React.FormEvent) {
    e.preventDefault();
    setAiError("");
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai-mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: aiPrompt,
          department: form.department,
          city: form.city,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error || "No se pudo analizar la idea.");
      } else {
        setAiPlan(data.plan);
        setAiRecs(data.recommendations || []);
        setAiMode(data.mode || "smart-local");
      }
    } catch {
      setAiError("Error de conexión al consultar el Copiloto IA.");
    } finally {
      setAiLoading(false);
    }
  }

  function applyAiPlanToVenture() {
    if (!aiPlan) return;
    const updated: VentureProject = {
      ...form,
      name: aiPlan.name,
      tagline: aiPlan.tagline,
      sector: aiPlan.sector,
      stage: aiPlan.stage,
      problem: aiPlan.problem,
      customerSegment: aiPlan.customerSegment,
      valueProposition: aiPlan.valueProposition,
      solution: aiPlan.solution,
      channels: aiPlan.channels,
      revenueStreams: aiPlan.revenueStreams,
      costStructure: aiPlan.costStructure,
      keyMetrics: aiPlan.keyMetrics,
      unfairAdvantage: aiPlan.unfairAdvantage,
      initialInvestmentCop: aiPlan.suggestedInvestmentCop,
      monthlyFixedCostsCop: aiPlan.suggestedFixedMonthlyCop,
      unitVariableCostCop: aiPlan.suggestedUnitCostCop,
      unitPriceCop: aiPlan.suggestedUnitPriceCop,
      monthlyTargetUnits: aiPlan.suggestedMonthlyUnits,
    };
    persistForm(
      updated,
      "¡Plan del Copiloto IA aplicado a tu Lean Canvas y Simulador Financiero!"
    );
    setTab("canvas");
  }

  async function handleCopyPitch() {
    const pitch = [
      `🚀 Emprendimiento (SAI): ${form.name}`,
      `📍 ${form.city}, ${form.department} · ${form.sector} (${form.stage})`,
      `💡 Problema: ${form.problem}`,
      `🎯 Propuesta de valor: ${form.valueProposition}`,
      `💰 Precio: ${formatCop(form.unitPriceCop)} | Margen c/u: ${formatCop(viability.unitMargin)} (${viability.marginPercent}%)`,
      viability.breakEvenUnitsMonthly !== null
        ? `📊 Punto de equilibrio mensual: ${viability.breakEvenUnitsMonthly} unidades (${formatCop(viability.breakEvenRevenueMonthly)})`
        : "⚠️ Ajustar precio de venta sobre el costo variable.",
      `📈 Utilidad mensual estimada (meta ${form.monthlyTargetUnits} uds): ${formatCop(viability.monthlyNetProfit)}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(pitch);
      setCopiedPitch(true);
      setTimeout(() => setCopiedPitch(false), 2500);
    } catch {
      // ignore clipboard denial
    }
  }

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(form, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${form.name.toLowerCase().replace(/[^a-z0-9]+/gi, "-") || "proyecto-sai"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const legalProgress = Math.round(
    (form.completedLegalSteps.length / FORMALIZATION_STEPS.length) * 100
  );

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 space-y-6">
      {/* Encabezado y barra de completitud */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-[#fff7ed] px-3 py-1 text-xs font-bold text-[#f26b44]">
                <Rocket className="h-3.5 w-3.5" /> Estudio Emprendedor SAI
              </span>
              {isGuest && (
                <Link
                  href="/registro"
                  className="text-xs font-semibold text-[#4da1d6] hover:underline"
                >
                  Modo invitado activo · Crea cuenta gratis para postular a convocatorias →
                </Link>
              )}
            </div>
            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              {form.name || "Mi Emprendimiento"}
            </h1>
            <p className="text-sm text-slate-600">
              Diseña tu modelo de negocio, valida tus números en pesos colombianos y prepárate para postular.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopyPitch}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44]"
            >
              {copiedPitch ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              {copiedPitch ? "¡Pitch copiado!" : "Copiar Pitch"}
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#4da1d6] hover:text-[#4da1d6]"
            >
              <Download className="h-4 w-4" /> Respaldo JSON
            </button>
            <Link
              href="/emprendedor/plan-imprimible"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-[#f26b44] transition-colors"
            >
              <Printer className="h-4 w-4" /> Plan Imprimible / PDF
            </Link>
          </div>
        </div>

        {/* Barra de completitud */}
        <div>
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-600">
              Completitud de tu Plan de Negocio
            </span>
            <span className="text-[#f26b44]">{completeness}% listo para postular</span>
          </div>
          <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#4da1d6] via-[#b84a7c] to-[#f26b44] transition-all"
              style={{ width: `${completeness}%` }}
            />
          </div>
        </div>

        {savedNotice && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" /> {savedNotice}
          </div>
        )}
      </div>

      {/* Pestañas del Estudio Emprendedor */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "ai" as StudioTab, label: "1. Copiloto IA de Ideas", icon: Sparkles },
          { id: "canvas" as StudioTab, label: "2. Perfil y Lean Canvas", icon: Layers },
          { id: "simulator" as StudioTab, label: "3. Simulador Financiero (COP)", icon: Calculator },
          { id: "legal" as StudioTab, label: `4. Ruta Legal Colombia (${legalProgress}%)`, icon: FileCheck2 },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                active
                  ? "bg-[#f26b44] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: COPILOTO IA */}
      {tab === "ai" && (
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-2xl border border-orange-200 bg-gradient-to-br from-[#fff7ed] to-white p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f26b44]">
              <Sparkles className="h-4 w-4" /> Copiloto Emprendedor SAI
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Cuéntanos tu idea en palabras simples
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              No necesitas saber términos técnicos. Cuéntanos qué quieres vender, en qué ciudad estás y a quién quieres ayudar. Te generamos el Lean Canvas, precios sugeridos en COP y primeros pasos sin riesgo.
            </p>

            <form onSubmit={handleAiAnalyze} className="space-y-3">
              <textarea
                rows={4}
                required
                minLength={15}
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ej. Quiero empezar un negocio de desayunos sorpresa y postres saludables en Medellín vendiendo por WhatsApp con $400.000 de capital inicial..."
                className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm focus:border-[#f26b44] focus:outline-none"
              />
              {aiError && (
                <p className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-700">
                  {aiError}
                </p>
              )}
              <button
                type="submit"
                disabled={aiLoading}
                className="w-full rounded-full bg-[#f26b44] py-3 text-xs font-bold text-white shadow-sm hover:bg-[#dc552e] disabled:opacity-60 transition-colors"
              >
                {aiLoading ? "Estructurando modelo de negocio..." : "Generar Lean Canvas y ruta de arranque"}
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {!aiPlan ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
                <Lightbulb className="mx-auto h-8 w-8 text-[#f26b44]" />
                <p className="text-sm font-bold text-slate-800">
                  Aquí verás tu modelo de negocio estructurado
                </p>
                <p className="text-xs text-slate-500">
                  Incluye propuesta de valor, costos estimados en COP, 3 acciones para tu primera semana y convocatorias recomendadas.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#4da1d6]">
                      {aiMode === "gemini" ? "Generado con Gemini IA" : "Análisis Estructurado SAI"}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">{aiPlan.name}</h3>
                    <p className="text-xs text-slate-600">{aiPlan.tagline}</p>
                  </div>
                  <button
                    type="button"
                    onClick={applyAiPlanToVenture}
                    className="rounded-full bg-[#f26b44] px-4 py-2 text-xs font-bold text-white hover:bg-[#dc552e]"
                  >
                    Aplicar todo a mi proyecto
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <span className="font-bold text-slate-700">Problema</span>
                    <p className="mt-1 text-slate-600">{aiPlan.problem}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <span className="font-bold text-slate-700">Propuesta única de valor</span>
                    <p className="mt-1 text-slate-600">{aiPlan.valueProposition}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <span className="font-bold text-slate-700">Clientes y canales</span>
                    <p className="mt-1 text-slate-600">
                      {aiPlan.customerSegment} · {aiPlan.channels}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#fff7ed] p-3 border border-orange-200">
                    <span className="font-bold text-[#f26b44]">Números sugeridos (COP)</span>
                    <p className="mt-1 text-slate-700">
                      Inversión: <strong>{formatCop(aiPlan.suggestedInvestmentCop)}</strong> · Costo c/u:{" "}
                      <strong>{formatCop(aiPlan.suggestedUnitCostCop)}</strong> · Venta:{" "}
                      <strong>{formatCop(aiPlan.suggestedUnitPriceCop)}</strong>
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Tus primeros 3 pasos esta semana (sin gastar de más)
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {aiPlan.firstWeekSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fff7ed] text-[11px] font-bold text-[#f26b44]">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {aiRecs.length > 0 && (
                  <div className="border-t border-slate-100 pt-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Convocatorias compatibles con esta idea
                    </h4>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {aiRecs.map((rec) => (
                        <Link
                          key={rec.id}
                          href={`/programas/${rec.id}`}
                          className="rounded-xl border border-slate-200 p-3 text-xs hover:border-[#f26b44]"
                        >
                          <p className="font-bold text-slate-900 line-clamp-2">{rec.title}</p>
                          <p className="mt-1 text-[11px] text-slate-500">{rec.allyName}</p>
                          <p className="mt-1 text-[11px] font-bold text-emerald-700">
                            {rec.matchScore}% afinidad
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 2: PERFIL Y LEAN CANVAS */}
      {tab === "canvas" && (
        <form onSubmit={handleSaveSubmit} className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
            <h2 className="text-lg font-bold text-slate-900">
              Identidad del Emprendimiento
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nombre del emprendimiento
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#f26b44] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Eslogan o resumen en una línea
                </label>
                <input
                  type="text"
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#f26b44] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Sector económico
                </label>
                <select
                  value={form.sector}
                  onChange={(e) => setForm({ ...form, sector: e.target.value })}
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Etapa actual
                </label>
                <select
                  value={form.stage}
                  onChange={(e) => setForm({ ...form, stage: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  {VENTURE_STAGES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Equipo de trabajo
                </label>
                <input
                  type="text"
                  value={form.teamSize}
                  onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                  placeholder="Ej. 1 fundador / 2 socios"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Departamento
                </label>
                <select
                  value={form.department}
                  onChange={(e) => handleDepartmentChange(e.target.value)}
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Ciudad / Municipio
                </label>
                <select
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  WhatsApp o catálogo web
                </label>
                <input
                  type="text"
                  value={form.whatsappOrPhone}
                  onChange={(e) => setForm({ ...form, whatsappOrPhone: e.target.value })}
                  placeholder="+57 300..."
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={form.isPublic}
                onChange={(e) => setForm({ ...form, isPublic: e.target.checked })}
                className="rounded border-slate-300 accent-[#f26b44]"
              />
              Permitir que incubadoras y mentores verificados vean mi proyecto en el directorio de aliados
            </label>
          </div>

          {/* 9 bloques del Lean Canvas */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Lienzo Lean Canvas (9 bloques clave)
                </h2>
                <p className="text-xs text-slate-600">
                  Este lienzo se adjunta automáticamente cuando postulas a Fondo Emprender o mentorías SAI.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTab("ai")}
                className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-[#fff7ed] px-3 py-1.5 text-xs font-semibold text-[#f26b44] hover:bg-[#f26b44] hover:text-white"
              >
                <Sparkles className="h-3.5 w-3.5" /> Rellenar con Copiloto IA
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                { key: "problem", label: "1. Problema que resuelves", placeholder: "¿Qué dolor o necesidad real tienen tus clientes?" },
                { key: "customerSegment", label: "2. Segmento de clientes", placeholder: "¿Quiénes te compran primero? Edad, zona, hábitos." },
                { key: "valueProposition", label: "3. Propuesta única de valor", placeholder: "¿Por qué te eligen a ti frente a lo que ya existe?" },
                { key: "solution", label: "4. Solución / Producto mínimo", placeholder: "¿Qué entregas en tu primera versión?" },
                { key: "channels", label: "5. Canales de venta", placeholder: "WhatsApp Business, Instagram, ferias, tiendas..." },
                { key: "revenueStreams", label: "6. Fuentes de ingreso", placeholder: "Venta por unidad, suscripción, combos, servicios..." },
                { key: "costStructure", label: "7. Estructura de costos", placeholder: "Insumos, empaques, envíos, internet..." },
                { key: "keyMetrics", label: "8. Métricas clave", placeholder: "Clientes nuevos/semana, recompra, margen neto..." },
                { key: "unfairAdvantage", label: "9. Ventaja diferencial", placeholder: "Receta propia, comunidad, alianza o menor costo..." },
              ].map((block) => (
                <div key={block.key} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    {block.label}
                  </label>
                  <textarea
                    rows={3}
                    value={String(form[block.key as keyof VentureProject] || "")}
                    onChange={(e) =>
                      setForm({ ...form, [block.key]: e.target.value })
                    }
                    placeholder={block.placeholder}
                    className="w-full rounded-lg border border-slate-200 bg-white p-2.5 text-xs leading-relaxed focus:border-[#f26b44] focus:outline-none"
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#f26b44] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#dc552e] transition-colors"
              >
                <Save className="h-4 w-4" /> Guardar perfil y Lean Canvas
              </button>
            </div>
          </div>
        </form>
      )}

      {/* TAB 3: SIMULADOR FINANCIERO COP */}
      {tab === "simulator" && (
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSaveSubmit}
            className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4da1d6]">
              <Calculator className="h-4 w-4" /> Variables en Pesos (COP)
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Simula tus costos y ventas mensuales
            </h2>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Inversión inicial para arrancar (COP)
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.initialInvestmentCop}
                  onChange={(e) =>
                    setForm({ ...form, initialInvestmentCop: Number(e.target.value) || 0 })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Costos fijos al mes (internet, transporte, gas, arriendo)
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.monthlyFixedCostsCop}
                  onChange={(e) =>
                    setForm({ ...form, monthlyFixedCostsCop: Number(e.target.value) || 0 })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Costo por unidad
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.unitVariableCostCop}
                    onChange={(e) =>
                      setForm({ ...form, unitVariableCostCop: Number(e.target.value) || 0 })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Precio de venta
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.unitPriceCop}
                    onChange={(e) =>
                      setForm({ ...form, unitPriceCop: Number(e.target.value) || 0 })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Meta de ventas al mes (unidades / servicios):{" "}
                  <strong className="text-[#f26b44]">{form.monthlyTargetUnits}</strong>
                </label>
                <input
                  type="range"
                  min={5}
                  max={600}
                  step={5}
                  value={form.monthlyTargetUnits}
                  onChange={(e) =>
                    setForm({ ...form, monthlyTargetUnits: Number(e.target.value) || 1 })
                  }
                  className="w-full accent-[#f26b44]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#f26b44] py-3 text-xs font-bold text-white hover:bg-[#dc552e]"
            >
              <Save className="h-4 w-4" /> Guardar cifras en mi proyecto
            </button>
          </form>

          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900">
                  Diagnóstico Financiero Mensual
                </h3>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    viability.healthStatus === "VIABLE"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : viability.healthStatus === "TIGHT"
                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {viability.healthStatus === "VIABLE"
                    ? "Modelo saludable"
                    : viability.healthStatus === "TIGHT"
                    ? "Margen ajustado — revisa precio o volumen"
                    : "En pérdida — sube el precio o baja costos"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <span className="text-[11px] font-medium text-slate-500">Margen por unidad</span>
                  <p className="mt-1 text-base font-bold text-slate-900">
                    {formatCop(viability.unitMargin)}
                  </p>
                  <p className="text-[11px] text-[#4da1d6] font-semibold">
                    {viability.marginPercent}% sobre venta
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <span className="text-[11px] font-medium text-slate-500">Equilibrio mensual</span>
                  <p className="mt-1 text-base font-bold text-slate-900">
                    {viability.breakEvenUnitsMonthly !== null
                      ? `${viability.breakEvenUnitsMonthly} uds`
                      : "N/A"}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {viability.breakEvenRevenueMonthly !== null
                      ? formatCop(viability.breakEvenRevenueMonthly)
                      : "Ajusta precio"}
                  </p>
                </div>
                <div className="rounded-xl bg-[#fff7ed] border border-orange-200 p-3.5">
                  <span className="text-[11px] font-medium text-slate-600">Utilidad neta / mes</span>
                  <p
                    className={`mt-1 text-base font-bold ${
                      viability.monthlyNetProfit >= 0 ? "text-[#f26b44]" : "text-red-600"
                    }`}
                  >
                    {formatCop(viability.monthlyNetProfit)}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Ventas: {formatCop(viability.monthlyRevenue)}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <span className="text-[11px] font-medium text-slate-500">Recuperas inversión</span>
                  <p className="mt-1 text-base font-bold text-slate-900">
                    {viability.paybackMonths !== null
                      ? viability.paybackMonths === 0
                        ? "Mes 1 ($0 inv.)"
                        : `${viability.paybackMonths} meses`
                      : "Sin retorno aún"}
                  </p>
                  <p className="text-[11px] text-slate-500">Según meta mensual</p>
                </div>
              </div>

              {/* 3 Escenarios */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
                  Comparativo de 3 escenarios de venta
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {viability.scenarios.map((sc) => (
                    <div
                      key={sc.label}
                      className="rounded-xl border border-slate-200 p-3.5 text-xs space-y-1"
                    >
                      <p className="font-bold text-slate-900">{sc.label}</p>
                      <p className="text-slate-500">{sc.units} unidades / mes</p>
                      <p className="text-slate-700">
                        Ingresos: <strong>{formatCop(sc.revenueCop)}</strong>
                      </p>
                      <p
                        className={`font-bold ${
                          sc.netProfitCop >= 0 ? "text-emerald-700" : "text-red-600"
                        }`}
                      >
                        Ganancia: {formatCop(sc.netProfitCop)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: RUTA LEGAL Y FORMALIZACIÓN COLOMBIA */}
      {tab === "legal" && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Ruta de Validación y Formalización en Colombia
              </h2>
              <p className="text-xs text-slate-600">
                Marca cada paso a medida que avanzas. Recuerda: primero valida tus primeras ventas, luego formaliza sin pagar multas innecesarias.
              </p>
            </div>
            <span className="rounded-full bg-[#fff7ed] border border-orange-200 px-3 py-1 text-xs font-bold text-[#f26b44]">
              {form.completedLegalSteps.length} / {FORMALIZATION_STEPS.length} completados
            </span>
          </div>

          <div className="space-y-3">
            {FORMALIZATION_STEPS.map((st) => {
              const checked = form.completedLegalSteps.includes(st.id);
              return (
                <label
                  key={st.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                    checked
                      ? "border-emerald-200 bg-emerald-50/40"
                      : "border-slate-200 bg-white hover:border-[#f26b44]/60"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleLegalStep(st.id)}
                    className="mt-1 h-4 w-4 accent-[#f26b44]"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900">
                        {st.step}. {st.title}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-[#4da1d6]">
                        {st.costLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {st.summary}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <span className="flex items-center gap-2 text-slate-700 font-medium">
              <FileText className="h-4 w-4 text-[#f26b44]" />
              ¿Ya completaste tu Lean Canvas y cifras? Imprime tu plan ejecutivo para presentarlo a mentores o al SENA.
            </span>
            <Link
              href="/emprendedor/plan-imprimible"
              className="rounded-full bg-[#f26b44] px-4 py-2 font-bold text-white hover:bg-[#dc552e]"
            >
              Ver plan imprimible →
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}

export default function VentureStudioPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl flex-1 px-4 py-12 text-center text-sm text-slate-500">
            Cargando Estudio Emprendedor...
          </div>
        }
      >
        <VentureStudioInner />
      </Suspense>
      <HomeFooter />
    </div>
  );
}
