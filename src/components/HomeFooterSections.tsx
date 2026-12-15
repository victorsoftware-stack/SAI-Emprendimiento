"use client";

import Link from "next/link";
import { SAI_EDUCACION_URL, SAI_EMPLEO_URL, SAI_WEB_URL } from "@/lib/colombia";
import { useLanguage } from "@/lib/i18n";

export function HomeAllyBanner() {
  const { t } = useLanguage();
  return (
    <section id="aliados" className="border-t border-slate-200 bg-[#fff7ed]/60 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
        <div className="max-w-xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#f26b44]">
            {t.banner.eyebrow}
          </span>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            {t.banner.title}
          </h2>
          <p className="mt-2 text-sm text-slate-600">{t.banner.desc}</p>
        </div>
        <Link
          href="/registro?tipo=aliado"
          className="shrink-0 rounded-full bg-[#f26b44] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#dc552e] transition-colors"
        >
          {t.banner.cta}
        </Link>
      </div>
    </section>
  );
}

export function HomeFooter() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-slate-200 bg-white py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
        <p>{t.footer.copy}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/oportunidades/bogota" className="hover:text-[#f26b44]">
            Bogotá
          </Link>
          <Link href="/oportunidades/medellin" className="hover:text-[#f26b44]">
            Medellín
          </Link>
          <Link href="/oportunidades/cali" className="hover:text-[#f26b44]">
            Cali
          </Link>
          <Link href="/oportunidades/virtual" className="hover:text-[#f26b44]">
            {t.footer.virtual}
          </Link>
          <Link href="/oportunidades/sin-capital" className="hover:text-[#f26b44]">
            {t.footer.noCapital}
          </Link>
          <Link href="/oportunidades/capital-semilla" className="hover:text-[#f26b44]">
            {t.footer.seedCapital}
          </Link>
          <Link href="/guias" className="hover:text-[#f26b44]">
            {t.footer.guides}
          </Link>
          <Link href="/politica-de-privacidad" className="hover:text-[#f26b44]">
            Privacidad (Ley 1581)
          </Link>
          <Link href="/terminos-y-condiciones" className="hover:text-[#f26b44]">
            Términos
          </Link>
          <a href={SAI_EMPLEO_URL} className="hover:text-[#f26b44]">
            SAI Empleo ↗
          </a>
          <a href={SAI_EDUCACION_URL} className="hover:text-[#f26b44]">
            Educación SAI ↗
          </a>
          <a
            href={SAI_WEB_URL}
            className="font-semibold text-[#f26b44] hover:underline"
          >
            {t.footer.fundacionLink} ↗
          </a>
        </div>
      </div>
      <div className="mx-auto mt-3 max-w-6xl border-t border-slate-100 px-4 pt-3 text-center text-[11px] text-slate-400 sm:px-6">
        SAI Emprendimiento es un servicio 100% gratuito para jóvenes y emprendedores en Colombia. Ningún aliado puede cobrarte por postular tu proyecto.
      </div>
    </footer>
  );
}
