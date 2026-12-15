"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  Compass,
  FileCheck2,
  Rocket,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import { SAI_EDUCACION_URL, SAI_WEB_URL } from "@/lib/colombia";

const GUIDES = [
  {
    icon: Sparkles,
    title: "1. Cómo empezar a emprender con $0 o poco capital",
    summary:
      "El error más común al emprender es gastar ahorros en arriendo o inventario antes de confirmar que alguien paga por tu solución.",
    tips: [
      "Vende bajo pedido por WhatsApp o redes antes de comprar stock grande.",
      "Habla con 10 posibles clientes reales y anota sus objeciones de precio.",
      "Usa el Copiloto IA en Mi Emprendimiento para resumir tu propuesta en 10 minutos.",
    ],
  },
  {
    icon: Calculator,
    title: "2. Fija precios reales y cuida tu flujo de caja en COP",
    summary:
      "Vender mucho sin margen solo acelera las pérdidas. Calcula siempre costos ocultos como domicilios, empaques y comisiones.",
    tips: [
      "Incluye tu propio tiempo de trabajo dentro del costo o meta salarial.",
      "Usa nuestro Simulador Financiero para conocer tu punto de equilibrio mensual.",
      "Separa tu bolsillo personal del dinero del negocio (por ejemplo con Nequi/Daviplata Negocios).",
    ],
  },
  {
    icon: FileCheck2,
    title: "3. Formalización inteligente y Fondo Emprender SENA",
    summary:
      "En Colombia puedes validar primero y luego formalizarte paso a paso aprovechando beneficios tributarios y capital semilla.",
    tips: [
      "El RUT ante la DIAN es gratuito y te permite emitir cuentas de cobro formales.",
      "Consulta la Ley 1780 de Emprendimiento Juvenil si tienes entre 18 y 35 años.",
      "Descarga tu Plan Ejecutivo en PDF para presentarlo ante Fondo Emprender o mentores SAI.",
    ],
  },
];

export default function EntrepreneurshipGuidesPage() {
  const [hasIdea, setHasIdea] = useState<"si" | "explorando">("si");
  const [hasSales, setHasSales] = useState<"ninguna" | "algunas" | "constantes">("ninguna");
  const [knowsCosts, setKnowsCosts] = useState<"si" | "no">("no");
  const [hasCapital, setHasCapital] = useState<"cero" | "poco" | "busca">("cero");

  const diagnosis = (() => {
    if (hasIdea === "explorando") {
      return {
        stage: "Etapa 0: Descubrimiento de Idea",
        recommendation:
          "Empieza por describir 2 o 3 habilidades que ya tienes en nuestro Copiloto IA y explora las convocatorias sin capital inicial.",
        ctaHref: "/emprendedor/mi-proyecto?tab=ai",
        ctaLabel: "Probar Copiloto IA de Ideas",
      };
    }
    if (knowsCosts === "no") {
      return {
        stage: "Etapa 1: Claridad Financiera Urgente",
        recommendation:
          "Antes de seguir invirtiendo o pidiendo préstamos, simula tu precio de venta, margen por unidad y punto de equilibrio en COP.",
        ctaHref: "/emprendedor/mi-proyecto?tab=simulator",
        ctaLabel: "Abrir Simulador Financiero",
      };
    }
    if (hasSales === "ninguna") {
      return {
        stage: "Etapa 2: Validación de Primeros Clientes",
        recommendation:
          "Ya tienes idea y números base. Tu meta de esta semana es lograr 5 ventas piloto sin alquilar local. Revisa la Ruta Legal y el Laboratorio SAI.",
        ctaHref: "/oportunidades/sin-capital",
        ctaLabel: "Ver programas sin capital inicial",
      };
    }
    if (hasCapital === "busca") {
      return {
        stage: "Etapa 3: Listo para Capital Semilla",
        recommendation:
          "Tienes ventas y costos claros. Completa tu Plan Imprimible en PDF y postúlate a Fondo Emprender SENA e incentivos regionales.",
        ctaHref: "/oportunidades/capital-semilla",
        ctaLabel: "Explorar Capital Semilla",
      };
    }
    return {
      stage: "Etapa 2+: Consolidación y Formalización",
      recommendation:
        "Sigue registrando tu recompra mensual y avanza en el checklist de RUT y Cámara de Comercio.",
      ctaHref: "/emprendedor/mi-proyecto?tab=legal",
      ctaLabel: "Ver Ruta Legal en Colombia",
    };
  })();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 space-y-8">
        <div className="rounded-2xl border border-orange-200 bg-gradient-to-r from-[#fff7ed] to-white p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-orange-200 px-3 py-1 text-xs font-semibold text-[#f26b44]">
            <BookOpen className="h-3.5 w-3.5" /> Academia Práctica · Fundación SAI
          </span>
          <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            Guías paso a paso para emprender en Colombia
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Consejos accionables pensados para jóvenes y emprendedores reales: validar sin endeudarte, fijar precios justos y postular con seguridad.
          </p>
        </div>

        {/* 3 Tarjetas de Guías */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {GUIDES.map((g) => {
            const Icon = g.icon;
            return (
              <article
                key={g.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff7ed] text-[#f26b44]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-base font-bold text-slate-900">{g.title}</h2>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{g.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {g.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#f26b44] mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Test interactivo de Madurez Emprendedora */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4da1d6]">
            <Compass className="h-4 w-4" /> Diagnóstico rápido en 1 minuto
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            ¿En qué punto está tu emprendimiento hoy?
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                1. ¿Ya sabes qué vender?
              </label>
              <select
                value={hasIdea}
                onChange={(e) => setHasIdea(e.target.value as "si" | "explorando")}
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              >
                <option value="si">Sí, ya tengo una idea concreta</option>
                <option value="explorando">Aún estoy explorando opciones</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                2. ¿Ya has realizado ventas?
              </label>
              <select
                value={hasSales}
                onChange={(e) =>
                  setHasSales(e.target.value as "ninguna" | "algunas" | "constantes")
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              >
                <option value="ninguna">Aún no he vendido</option>
                <option value="algunas">Ya hice primeras ventas piloto</option>
                <option value="constantes">Vendo cada semana</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                3. ¿Conoces tu margen real?
              </label>
              <select
                value={knowsCosts}
                onChange={(e) => setKnowsCosts(e.target.value as "si" | "no")}
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              >
                <option value="no">Todavía no he calculado costos</option>
                <option value="si">Sí, sé cuánto gano por unidad</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                4. ¿Cómo está tu capital?
              </label>
              <select
                value={hasCapital}
                onChange={(e) =>
                  setHasCapital(e.target.value as "cero" | "poco" | "busca")
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              >
                <option value="cero">Arranco con $0 o muy poco</option>
                <option value="poco">Tengo un pequeño ahorro base</option>
                <option value="busca">Busco capital semilla para escalar</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-orange-200 bg-[#fff7ed]/70 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#f26b44]">
                {diagnosis.stage}
              </span>
              <p className="text-sm font-medium text-slate-800">
                {diagnosis.recommendation}
              </p>
            </div>
            <Link
              href={diagnosis.ctaHref}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#f26b44] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#dc552e]"
            >
              <Rocket className="h-4 w-4" /> {diagnosis.ctaLabel}
            </Link>
          </div>
        </section>

        {/* Alerta antifraude */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-6 w-6 shrink-0 text-[#f26b44] mt-0.5" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Compromiso Cero Cobros · Fundación SAI
              </h2>
              <p className="text-xs text-slate-600">
                Ninguna convocatoria oficial o aliado verificado en SAI Emprendimiento te pedirá consignaciones previas para acceder a capital semilla o mentorías.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href={SAI_EDUCACION_URL}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-[#b84a7c] hover:text-[#b84a7c]"
            >
              Cursos Educación SAI ↗
            </a>
            <a
              href={SAI_WEB_URL}
              className="rounded-full bg-[#f26b44] px-5 py-2 text-xs font-semibold text-white hover:bg-[#dc552e]"
            >
              fundacionsai.org ↗
            </a>
          </div>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
