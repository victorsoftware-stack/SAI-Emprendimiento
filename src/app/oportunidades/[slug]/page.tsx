import Link from "next/link";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import { INITIAL_PROGRAMS, type VentureProgramItem } from "@/lib/programs";
import { MapPin, ShieldCheck } from "lucide-react";

const SLUG_MAP: Record<
  string,
  { label: string; subtitle: string; predicate: (p: VentureProgramItem) => boolean }
> = {
  bogota: {
    label: "Emprendimiento y Capital Semilla en Bogotá D.C.",
    subtitle: "Convocatorias presenciales, híbridas y virtuales disponibles en Bogotá.",
    predicate: (p) => p.department === "Bogotá D.C." || p.modality === "Virtual Nacional",
  },
  medellin: {
    label: "Emprendimiento en Medellín y Antioquia",
    subtitle: "Programas de impulso productivo, economía popular y capital semilla en Antioquia.",
    predicate: (p) => p.department === "Antioquia" || p.modality === "Virtual Nacional",
  },
  cali: {
    label: "Emprendimiento en Cali y Valle del Cauca",
    subtitle: "Retos de innovación verde, mentorías y convocatorias nacionales para el Valle.",
    predicate: (p) => p.department === "Valle del Cauca" || p.modality === "Virtual Nacional",
  },
  barranquilla: {
    label: "Emprendimiento en Barranquilla y Atlántico",
    subtitle: "Aceleración digital, ventas por WhatsApp y programas nacionales en el Caribe.",
    predicate: (p) => p.department === "Atlántico" || p.modality === "Virtual Nacional",
  },
  bucaramanga: {
    label: "Emprendimiento en Bucaramanga y Santander",
    subtitle: "Semilleros digitales, servicios B2B y convocatorias nacionales en Santander.",
    predicate: (p) => p.department === "Santander" || p.modality === "Virtual Nacional",
  },
  virtual: {
    label: "Convocatorias y Mentorías 100% Virtuales en Colombia",
    subtitle: "Emprende desde cualquier municipio de los 32 departamentos sin desplazarte.",
    predicate: (p) => p.modality === "Virtual Nacional",
  },
  "sin-capital": {
    label: "Emprender Sin Capital Inicial en Colombia",
    subtitle: "Rutas y mentorías gratuitas para validar tu negocio con inversión mínima o $0.",
    predicate: (p) => p.noInitialCapitalRequired,
  },
  "capital-semilla": {
    label: "Capital Semilla y Fondo Emprender en Colombia",
    subtitle: "Convocatorias con recursos condonables, premios e incentivos para escalar.",
    predicate: (p) => (p.fundingMaxCop ?? 0) >= 3000000,
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const info = SLUG_MAP[slug] || {
    label: `Oportunidades de emprendimiento en ${slug}`,
    subtitle: "Convocatorias activas para emprender en Colombia con Fundación SAI.",
  };
  return {
    title: `${info.label} | SAI Emprendimiento — Fundación SAI`,
    description: info.subtitle,
  };
}

export default async function VentureSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const info = SLUG_MAP[slug] || {
    label: `Oportunidades de emprendimiento: ${slug}`,
    subtitle: "Convocatorias verificadas para jóvenes y emprendedores en Colombia.",
    predicate: (p: VentureProgramItem) =>
      `${p.city} ${p.department} ${p.sector} ${p.title}`
        .toLowerCase()
        .includes(slug.toLowerCase()),
  };

  const list = INITIAL_PROGRAMS.filter(
    (p) => p.status === "PUBLISHED" && info.predicate(p)
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 space-y-6">
        <div className="rounded-2xl border border-orange-200 bg-gradient-to-r from-[#fff7ed] to-white p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#f26b44]">
            SAI Emprendimiento · Fundación SAI
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            {info.label}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{info.subtitle}</p>
          <p className="mt-2 text-xs font-semibold text-slate-500">
            {list.length} {list.length === 1 ? "oportunidad activa" : "oportunidades activas"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {list.map((prog) => (
            <Link
              key={prog.id}
              href={`/programas/${prog.id}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-[#f26b44] transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-bold text-slate-900">{prog.title}</h2>
                  <div className="mt-1 flex items-center gap-2 text-xs text-slate-600">
                    <span>{prog.ally.name}</span>
                    {prog.ally.isVerified && (
                      <span className="inline-flex items-center gap-1 text-[#f26b44] font-semibold">
                        <ShieldCheck className="h-3.5 w-3.5" /> Verificada
                      </span>
                    )}
                  </div>
                </div>
                <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                  {prog.modality}
                </span>
              </div>
              <p className="mt-2 line-clamp-2 text-xs text-slate-600">
                {prog.description}
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
                <MapPin className="h-3.5 w-3.5 text-[#f26b44]" />
                {prog.city}, {prog.department} ·{" "}
                <strong className="text-[#f26b44]">{prog.fundingLabel}</strong>
              </p>
            </Link>
          ))}
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
