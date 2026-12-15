"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff7ed] text-[#f26b44]">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#f26b44]">
          SAI Emprendimiento · Fundación SAI
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Ocurrió un inconveniente temporal
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          No te preocupes, puedes intentar cargar nuevamente la página o volver al inicio del portal.
        </p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f26b44] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#dc552e] transition-colors"
          >
            <RotateCcw className="h-4 w-4" /> Reintentar
          </button>
          <Link
            href="/"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44] transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
