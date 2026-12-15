"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import {
  COLOMBIA_DEPARTMENTS,
  DEPARTMENT_NAMES,
  FUNDING_TYPES,
  SUPPORT_MODALITIES,
  VENTURE_SECTORS,
  VENTURE_STAGES,
} from "@/lib/colombia";
import {
  publishAllyProgram,
  useEmprendimientoStore,
} from "@/lib/emprendimiento-store";

export default function NewAllyProgramPage() {
  const router = useRouter();
  const { currentUser } = useEmprendimientoStore();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [benefits, setBenefits] = useState("");
  const [sector, setSector] = useState<string>(VENTURE_SECTORS[0]);
  const [stage, setStage] = useState<string>(VENTURE_STAGES[0]);
  const [modality, setModality] = useState<string>(SUPPORT_MODALITIES[0]);
  const [fundingType, setFundingType] = useState<string>(FUNDING_TYPES[0]);
  const [department, setDepartment] = useState("Bogotá D.C.");
  const [city, setCity] = useState("Bogotá");
  const [fundingMinCop, setFundingMinCop] = useState("");
  const [fundingMaxCop, setFundingMaxCop] = useState("");
  const [fundingLabel, setFundingLabel] = useState("");
  const [noInitialCapitalRequired, setNoInitialCapitalRequired] = useState(true);
  const [deadlineLabel, setDeadlineLabel] = useState("Convocatoria abierta");
  const [questions, setQuestions] = useState<string[]>([
    "¿Cuál es el problema que resuelve tu emprendimiento?",
  ]);
  const [error, setError] = useState("");

  const cities = COLOMBIA_DEPARTMENTS[department] || [];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = publishAllyProgram({
      title,
      description,
      requirements,
      benefits,
      sector,
      stage,
      modality,
      fundingType,
      department,
      city,
      fundingMinCop: fundingMinCop ? Number(fundingMinCop) : null,
      fundingMaxCop: fundingMaxCop ? Number(fundingMaxCop) : null,
      fundingLabel,
      noInitialCapitalRequired,
      deadlineLabel,
      screeningQuestions: questions,
    });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    router.push("/aliado");
  }

  if (!currentUser || currentUser.role !== "ALLY") {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="mx-auto max-w-xl flex-1 px-4 py-12 text-center space-y-4">
          <h1 className="text-xl font-bold text-slate-900">
            Solo aliados e incubadoras pueden publicar convocatorias
          </h1>
          <Link
            href="/login"
            className="inline-block rounded-full bg-[#f26b44] px-5 py-2.5 text-xs font-bold text-white"
          >
            Iniciar sesión como Aliado
          </Link>
        </main>
        <HomeFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 space-y-6">
        <Link
          href="/aliado"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#f26b44]"
        >
          <ArrowLeft className="h-4 w-4" /> Volver al Panel Aliado
        </Link>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5"
        >
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Publicar convocatoria o programa de mentoría
            </h1>
            <p className="text-xs text-slate-600">
              Conecta con emprendedores en Colombia que ya cuentan con Lean Canvas y simulador financiero.
            </p>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">
                Título de la convocatoria
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej. Fondo Semilla Emprendimiento Digital 2027"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Sector principal</label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              >
                {VENTURE_SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Etapa objetivo</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              >
                {VENTURE_STAGES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Modalidad</label>
              <select
                value={modality}
                onChange={(e) => setModality(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              >
                {SUPPORT_MODALITIES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Tipo de apoyo</label>
              <select
                value={fundingType}
                onChange={(e) => setFundingType(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              >
                {FUNDING_TYPES.map((ft) => (
                  <option key={ft} value={ft}>
                    {ft}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Departamento</label>
              <select
                value={department}
                onChange={(e) => {
                  const dep = e.target.value;
                  setDepartment(dep);
                  setCity((COLOMBIA_DEPARTMENTS[dep] || [])[0] || "");
                }}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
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
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Monto mínimo COP (opcional)
              </label>
              <input
                type="number"
                value={fundingMinCop}
                onChange={(e) => setFundingMinCop(e.target.value)}
                placeholder="0"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Monto máximo COP (opcional)
              </label>
              <input
                type="number"
                value={fundingMaxCop}
                onChange={(e) => setFundingMaxCop(e.target.value)}
                placeholder="10000000"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Etiqueta visible de apoyo
              </label>
              <input
                type="text"
                value={fundingLabel}
                onChange={(e) => setFundingLabel(e.target.value)}
                placeholder="Ej. Hasta $10.000.000 COP + mentoría"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Fecha de cierre</label>
              <input
                type="text"
                value={deadlineLabel}
                onChange={(e) => setDeadlineLabel(e.target.value)}
                placeholder="Ej. Cierra 28 de febrero 2027"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="flex items-center gap-2 font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={noInitialCapitalRequired}
                  onChange={(e) => setNoInitialCapitalRequired(e.target.checked)}
                  className="accent-[#f26b44]"
                />
                Apta para emprendedores sin capital inicial
              </label>
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Descripción</label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Requisitos</label>
              <textarea
                required
                rows={3}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Beneficios</label>
              <textarea
                required
                rows={2}
                value={benefits}
                onChange={(e) => setBenefits(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-700">Preguntas filtro para emprendedores</span>
              <button
                type="button"
                onClick={() => setQuestions([...questions, ""])}
                className="inline-flex items-center gap-1 font-semibold text-[#f26b44]"
              >
                <Plus className="h-3.5 w-3.5" /> Añadir pregunta
              </button>
            </div>
            {questions.map((q, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  type="text"
                  value={q}
                  onChange={(e) =>
                    setQuestions(
                      questions.map((item, i) => (i === idx ? e.target.value : item))
                    )
                  }
                  className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setQuestions(questions.filter((_, i) => i !== idx))
                  }
                  className="rounded-lg border border-slate-200 px-2.5 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#f26b44] py-3 text-sm font-bold text-white hover:bg-[#dc552e]"
          >
            Publicar convocatoria en SAI Emprendimiento
          </button>
        </form>
      </main>
      <HomeFooter />
    </div>
  );
}
