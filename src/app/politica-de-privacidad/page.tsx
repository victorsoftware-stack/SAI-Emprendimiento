import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";

export const metadata: Metadata = {
  title: "Política de Privacidad (Ley 1581) | SAI Emprendimiento",
  description:
    "Política de protección de datos personales y Habeas Data de SAI Emprendimiento — Fundación SAI en Colombia.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 space-y-6">
          <div className="border-b border-slate-200 pb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-[#fff7ed] px-3 py-1 text-xs font-semibold text-[#f26b44]">
              <ShieldCheck className="h-3.5 w-3.5" /> Ley 1581 de 2012 · Habeas Data Colombia
            </span>
            <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
              Política de Privacidad y Tratamiento de Datos Personales
            </h1>
            <p className="mt-2 text-xs text-slate-500">
              Última actualización: 2026 · Responsable: Fundación SAI (Servicio · Aprendizaje · Innovación)
            </p>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="text-base font-bold text-slate-900">1. Responsable del tratamiento</h2>
            <p>
              La <strong>Fundación SAI</strong> es responsable del tratamiento de los datos ingresados en{" "}
              <strong>SAI Emprendimiento</strong>, en cumplimiento de la Ley Estatutaria 1581 de 2012 y el Decreto 1377 de 2013 de la República de Colombia.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="text-base font-bold text-slate-900">2. Finalidad de los datos de tu proyecto</h2>
            <p>
              Tu Lean Canvas, simulaciones financieras en pesos colombianos y datos de contacto se utilizan exclusivamente para ayudarte a estructurar tu emprendimiento y postularlo a convocatorias de capital semilla y mentoría cuando tú lo decidas.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="text-base font-bold text-slate-900">3. Derechos del titular</h2>
            <p>
              Puedes actualizar, exportar en JSON o eliminar la información de tu proyecto en cualquier momento desde{" "}
              <Link href="/emprendedor/mi-proyecto" className="font-semibold text-[#f26b44] hover:underline">
                Mi Emprendimiento
              </Link>
              .
            </p>
          </section>
        </article>
      </main>
      <HomeFooter />
    </div>
  );
}
