"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-4">
          <h1 className="text-xl font-bold text-slate-900">
            Recuperar contraseña
          </h1>
          <p className="text-xs text-slate-600">
            Ingresa tu correo registrado en SAI Emprendimiento para recibir instrucciones de recuperación.
          </p>

          {sent ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800 space-y-2">
              <p>
                Si existe una cuenta asociada a <strong>{email}</strong>, recibirás un enlace de restablecimiento en tu correo.
              </p>
              <Link
                href="/login"
                className="inline-block font-bold text-[#f26b44] hover:underline"
              >
                Volver a iniciar sesión →
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.co"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#f26b44] py-2.5 text-sm font-semibold text-white hover:bg-[#dc552e]"
              >
                Enviar instrucciones
              </button>
            </form>
          )}
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
