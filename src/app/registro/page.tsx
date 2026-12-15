"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import {
  COLOMBIA_DEPARTMENTS,
  DEPARTMENT_NAMES,
  VENTURE_SECTORS,
} from "@/lib/colombia";
import { registerAccount } from "@/lib/emprendimiento-store";
import { useLanguage } from "@/lib/i18n";

function RegisterFormInner() {
  const searchParams = useSearchParams();
  const initialRole =
    searchParams.get("tipo") === "aliado" ? "ALLY" : "ENTREPRENEUR";

  const { t } = useLanguage();
  const [role, setRole] = useState<"ENTREPRENEUR" | "ALLY">(initialRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [orgName, setOrgName] = useState("");
  const [nit, setNit] = useState("");
  const [sector, setSector] = useState<string>(VENTURE_SECTORS[0]);
  const [department, setDepartment] = useState("Bogotá D.C.");
  const [city, setCity] = useState("Bogotá");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const cities = COLOMBIA_DEPARTMENTS[department] || [];

  function handleDepartmentChange(dep: string) {
    setDepartment(dep);
    const list = COLOMBIA_DEPARTMENTS[dep] || [];
    setCity(list[0] || "");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!acceptedTerms) {
      setError("Debes aceptar la política de privacidad (Ley 1581) y términos.");
      return;
    }
    setError("");
    setLoading(true);
    const res = registerAccount({
      role,
      name,
      email,
      password,
      orgName: role === "ALLY" ? orgName : undefined,
      nit: role === "ALLY" ? nit : undefined,
      sector: role === "ALLY" ? sector : undefined,
      department,
      city,
    });
    if (!res.ok) {
      setError(res.error);
      setLoading(false);
      return;
    }
    router.push(role === "ALLY" ? "/aliado" : "/emprendedor/mi-proyecto");
    router.refresh();
  }

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900 text-center">
          {t.register.title}
        </h1>
        <p className="mt-1 text-center text-sm text-slate-600">
          {t.register.subtitle}
        </p>

        {/* Selector de rol */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setRole("ENTREPRENEUR")}
            className={`rounded-lg py-2 text-xs font-semibold transition-colors sm:text-sm ${
              role === "ENTREPRENEUR"
                ? "bg-white text-[#f26b44] shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {t.register.imEntrepreneur}
          </button>
          <button
            type="button"
            onClick={() => setRole("ALLY")}
            className={`rounded-lg py-2 text-xs font-semibold transition-colors sm:text-sm ${
              role === "ALLY"
                ? "bg-white text-[#f26b44] shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {t.register.imAlly}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {role === "ALLY" ? t.register.allyLeadName : t.register.fullName}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Laura Gómez"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26b44] focus:outline-none"
            />
          </div>

          {role === "ALLY" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.register.orgName}
                </label>
                <input
                  type="text"
                  required
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="Ej. Incubadora Impacto"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26b44] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.register.nit}
                </label>
                <input
                  type="text"
                  value={nit}
                  onChange={(e) => setNit(e.target.value)}
                  placeholder="Ej. 901.234.567-8"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26b44] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.register.sector}
                </label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26b44] focus:outline-none"
                >
                  {VENTURE_SECTORS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.register.department}
              </label>
              <select
                value={department}
                onChange={(e) => handleDepartmentChange(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26b44] focus:outline-none"
              >
                {DEPARTMENT_NAMES.map((dep) => (
                  <option key={dep} value={dep}>
                    {dep}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.register.city}
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26b44] focus:outline-none"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t.register.email}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.co"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26b44] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t.register.password}
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26b44] focus:outline-none"
            />
          </div>

          <label className="flex items-start gap-2 text-xs text-slate-600">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-0.5 accent-[#f26b44]"
            />
            <span>
              Acepto los{" "}
              <Link
                href="/terminos-y-condiciones"
                className="font-semibold text-[#f26b44] hover:underline"
              >
                Términos y Condiciones
              </Link>{" "}
              y autorizo el tratamiento de datos según la{" "}
              <Link
                href="/politica-de-privacidad"
                className="font-semibold text-[#f26b44] hover:underline"
              >
                Política de Privacidad (Ley 1581 de 2012)
              </Link>
              .
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#f26b44] py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#dc552e] disabled:opacity-60 transition-colors"
          >
            {loading ? t.register.submitting : t.register.submit}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-slate-600">
          {t.register.hasAccount}{" "}
          <Link href="/login" className="font-semibold text-[#f26b44] hover:underline">
            {t.register.loginLink}
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center p-10 text-sm text-slate-500">
            Cargando formulario...
          </div>
        }
      >
        <RegisterFormInner />
      </Suspense>
      <HomeFooter />
    </div>
  );
}
