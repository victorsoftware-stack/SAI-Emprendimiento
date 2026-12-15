"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import { loginWithCredentials } from "@/lib/emprendimiento-store";
import { useLanguage } from "@/lib/i18n";

export default function LoginPage() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = loginWithCredentials(email, password);
    if (!res.ok) {
      setError(res.error);
      setLoading(false);
      return;
    }
    if (res.user.role === "ALLY") {
      router.push("/aliado");
    } else if (res.user.role === "ADMIN") {
      router.push("/admin");
    } else {
      router.push("/emprendedor/mi-proyecto");
    }
    router.refresh();
  }

  function fillDemo(demoEmail: string) {
    setEmail(demoEmail);
    setPassword("Password123!");
    setError("");
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#fff7ed] px-3 py-1 text-xs font-semibold text-[#f26b44] border border-orange-200">
              {t.login.badge}
            </span>
            <h1 className="mt-3 text-2xl font-bold text-slate-900">
              {t.login.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{t.login.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.login.email}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26b44] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.login.password}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26b44] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#f26b44] py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#dc552e] disabled:opacity-60 transition-colors"
            >
              {loading ? t.login.submitting : t.login.submit}
            </button>
          </form>

          {/* Cuentas de demostración */}
          <div className="mt-6 rounded-xl border border-orange-200 bg-[#fff7ed] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#f26b44]">
              {t.login.demoTitle}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fillDemo("emprendedor@correo.co")}
                className="rounded-lg border border-orange-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44]"
              >
                {t.login.entrepreneur}
              </button>
              <button
                type="button"
                onClick={() => fillDemo("aliado@fundacionsai.org")}
                className="rounded-lg border border-orange-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44]"
              >
                {t.login.ally}
              </button>
              <button
                type="button"
                onClick={() => fillDemo("admin@fundacionsai.org")}
                className="rounded-lg border border-orange-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44]"
              >
                {t.login.admin}
              </button>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-slate-500">
            <Link href="/recuperar-clave" className="hover:text-[#f26b44] hover:underline">
              {t.login.forgot}
            </Link>
          </p>

          <p className="mt-3 text-center text-xs text-slate-600">
            {t.login.noAccount}{" "}
            <Link href="/registro" className="font-semibold text-[#f26b44] hover:underline">
              {t.login.registerLink}
            </Link>
          </p>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
