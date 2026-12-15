import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";

export const metadata: Metadata = {
  title: "Términos y Condiciones | SAI Emprendimiento",
  description:
    "Condiciones de uso, gratuidad para emprendedores y reglas para aliados en SAI Emprendimiento — Fundación SAI.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 space-y-6">
          <div className="border-b border-slate-200 pb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-[#fff7ed] px-3 py-1 text-xs font-semibold text-[#f26b44]">
              <FileText className="h-3.5 w-3.5" /> Condiciones de Uso · Colombia
            </span>
            <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
              Términos y Condiciones de SAI Emprendimiento
            </h1>
            <p className="mt-2 text-xs text-slate-500">
              Última actualización: 2026 · Plataforma operada por la Fundación SAI
            </p>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="text-base font-bold text-slate-900">
              1. Servicio 100% gratuito para jóvenes y emprendedores
            </h2>
            <p>
              El uso del Copiloto IA, Lean Canvas, Simulador Financiero, Ruta Legal y postulación a convocatorias en{" "}
              <strong>SAI Emprendimiento</strong> es completamente gratuito para los emprendedores. Ningún aliado puede cobrar dinero por participar en procesos de selección o mentoría publicados como gratuitos.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="text-base font-bold text-slate-900">
              2. Carácter orientativo de las proyecciones
            </h2>
            <p>
              Las cifras calculadas en el Simulador Financiero (COP), los análisis generados con IA y la lista de formalización constituyen herramientas educativas y de planeación. Antes de firmar contratos o adquirir deuda, te recomendamos validar con tu centro de desarrollo empresarial SENA o mentor asignado.
            </p>
          </section>
        </article>
      </main>
      <HomeFooter />
    </div>
  );
}
