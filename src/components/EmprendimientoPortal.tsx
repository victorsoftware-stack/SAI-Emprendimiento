"use client";

import { useState, useSyncExternalStore } from "react";
import {
  formatCop,
  SAI_EDUCACION_URL,
  SAI_EMPLEO_URL,
  SAI_WEB_URL,
  VENTURE_PROGRAMS,
  type VentureStage,
} from "@/lib/ventures";
import {
  ArrowLeft,
  ArrowUpRight,
  Calculator,
  Check,
  Copy,
  Lightbulb,
  MapPin,
  Moon,
  Rocket,
  Sun,
} from "lucide-react";

type Theme = "light" | "dark";

function subscribeTheme(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const h = () => callback();
  window.addEventListener("sai_theme_change", h);
  return () => window.removeEventListener("sai_theme_change", h);
}

function getThemeSnapshot(): Theme {
  if (typeof window === "undefined") return "light";
  return localStorage.getItem("sai_theme") === "dark" ? "dark" : "light";
}

const STAGES: ("Todas" | VentureStage)[] = [
  "Todas",
  "Idea inicial",
  "Validación",
  "Capital semilla",
];

export function EmprendimientoPortal() {
  const theme = useSyncExternalStore<Theme>(
    subscribeTheme,
    getThemeSnapshot,
    () => "light"
  );

  const [stageFilter, setStageFilter] = useState<"Todas" | VentureStage>("Todas");
  const [ventureName, setVentureName] = useState("Postres Saludables del Barrio");
  const [problemSolved, setProblemSolved] = useState(
    "Snacks económicos y nutritivos para estudiantes universitarios"
  );
  const [initialInvestment, setInitialInvestment] = useState("600000");
  const [unitCost, setUnitCost] = useState("3500");
  const [unitPrice, setUnitPrice] = useState("7000");
  const [copied, setCopied] = useState(false);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("sai_theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.dispatchEvent(new Event("sai_theme_change"));
  }

  const inv = Number(initialInvestment) || 0;
  const cost = Number(unitCost) || 0;
  const price = Number(unitPrice) || 0;
  const marginPerUnit = price - cost;
  const breakEvenUnits =
    marginPerUnit > 0 ? Math.ceil(inv / marginPerUnit) : null;

  const filteredPrograms =
    stageFilter === "Todas"
      ? VENTURE_PROGRAMS
      : VENTURE_PROGRAMS.filter((p) => p.stage === stageFilter);

  const pitchSummary = [
    `🚀 Mi Emprendimiento (SAI): ${ventureName}`,
    `💡 Problema que resuelve: ${problemSolved}`,
    `💰 Inversión inicial: ${formatCop(inv)} | Precio: ${formatCop(price)} | Margen por unidad: ${formatCop(marginPerUnit)}`,
    breakEvenUnits
      ? `📊 Punto de equilibrio: ${breakEvenUnits} unidades vendidas para recuperar la inversión.`
      : "⚠️ Ajusta el precio para que sea mayor al costo por unidad.",
  ].join("\n");

  async function handleCopyPitch() {
    try {
      await navigator.clipboard.writeText(pitchSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header conectado */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#fcf9f5]/90 backdrop-blur-md dark:border-slate-800 dark:bg-[#0b1324]/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <a
              href={SAI_WEB_URL}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#4da1d6] hover:text-[#4da1d6] dark:border-slate-700 dark:bg-[#131f38] dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Fundación SAI
            </a>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#4da1d6] to-[#f26b44] text-xs font-extrabold text-white">
                EMP
              </span>
              <span className="font-[family-name:var(--font-outfit)] text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                Emprendimiento SAI
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={SAI_EDUCACION_URL}
              className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#b84a7c] dark:border-slate-700 dark:bg-[#131f38] dark:text-slate-200"
            >
              Educación ↗
            </a>
            <a
              href={SAI_EMPLEO_URL}
              className="inline-flex items-center gap-1 rounded-full bg-[#f26b44] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#dc552e]"
            >
              SAI Empleo <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Cambiar tema"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#131f38] dark:text-slate-200"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="sai-emp-hero border-b border-slate-200/70 py-12 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3 py-1 text-xs font-bold text-[#4da1d6] dark:border-sky-900/60 dark:bg-[#131f38]">
              <Rocket className="h-3.5 w-3.5" /> Emprendimiento Juvenil · Fundación SAI
            </span>
            <h1 className="mt-3 font-[family-name:var(--font-outfit)] text-3xl font-extrabold text-slate-900 sm:text-5xl dark:text-white">
              Convierte tu idea en un proyecto sostenible
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Encuentra convocatorias vigentes de capital semilla, calcula tu punto de equilibrio en pesos colombianos y prepárate para emprender o crecer junto a nuestra comunidad.
            </p>
          </div>
        </section>

        {/* Convocatorias + Calculadora Canvas */}
        <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Convocatorias y Capital Semilla ({filteredPrograms.length})
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {STAGES.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStageFilter(st)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                      stageFilter === st
                        ? "bg-[#4da1d6] text-white"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-[#4da1d6] dark:border-slate-700 dark:bg-[#131f38] dark:text-slate-200"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredPrograms.map((p) => (
                <article
                  key={p.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#131f38]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-[#2b7cb3] dark:bg-sky-950/60 dark:text-sky-300">
                      {p.stage}
                    </span>
                    <span className="text-[11px] font-bold text-[#f26b44]">
                      {p.amount}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {p.entity} · {p.deadline}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {p.summary}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-[#4da1d6]" />
                    {p.scope}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Simulador Canvas & Finanzas Básicas */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 dark:border-slate-800 dark:bg-[#131f38]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f26b44]">
                <Calculator className="h-4 w-4" /> Simulador de Viabilidad (COP)
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Arma el resumen de tu emprendimiento
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                    Nombre de tu proyecto
                  </label>
                  <input
                    type="text"
                    value={ventureName}
                    onChange={(e) => setVentureName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b1324] dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                    Problema que resuelve
                  </label>
                  <input
                    type="text"
                    value={problemSolved}
                    onChange={(e) => setProblemSolved(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#0b1324] dark:text-white"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                      Inversión
                    </label>
                    <input
                      type="number"
                      value={initialInvestment}
                      onChange={(e) => setInitialInvestment(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-[#0b1324] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                      Costo c/u
                    </label>
                    <input
                      type="number"
                      value={unitCost}
                      onChange={(e) => setUnitCost(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-[#0b1324] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                      Precio venta
                    </label>
                    <input
                      type="number"
                      value={unitPrice}
                      onChange={(e) => setUnitPrice(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-[#0b1324] dark:text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-orange-200 bg-[#fff7ed] p-4 space-y-1.5 dark:border-orange-900/60 dark:bg-orange-950/30">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#f26b44]">
                  <Lightbulb className="h-4 w-4" /> Resultado estimado
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200">
                  Ganancia por venta: <strong>{formatCop(marginPerUnit)}</strong>
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-200">
                  Punto de equilibrio:{" "}
                  <strong>
                    {breakEvenUnits
                      ? `${breakEvenUnits} unidades para recuperar la inversión`
                      : "Aumenta el precio de venta sobre el costo"}
                  </strong>
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyPitch}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 py-3 text-xs font-bold text-white hover:bg-[#4da1d6] transition-colors dark:bg-[#4da1d6]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "¡Resumen copiado!" : "Copiar resumen de mi proyecto"}
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
