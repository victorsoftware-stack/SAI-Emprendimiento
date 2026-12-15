import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import { SearchX } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff7ed] text-[#f26b44]">
            <SearchX className="h-6 w-6" />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#f26b44]">
            Error 404
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            Página o convocatoria no encontrada
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Es posible que la convocatoria haya cerrado o que el enlace ya no esté disponible.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="rounded-xl bg-[#f26b44] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#dc552e] transition-colors"
            >
              Explorar convocatorias
            </Link>
            <Link
              href="/emprendedor/mi-proyecto"
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44] transition-colors"
            >
              Ir a Mi Emprendimiento
            </Link>
          </div>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
