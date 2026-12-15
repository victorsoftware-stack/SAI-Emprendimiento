"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ExternalLink,
  Globe,
  LogOut,
  Menu,
  Moon,
  Rocket,
  Sun,
  User,
  X,
} from "lucide-react";
import { SAI_EMPLEO_URL, SAI_WEB_URL } from "@/lib/colombia";
import { logoutAccount, useEmprendimientoStore } from "@/lib/emprendimiento-store";
import { useLanguage } from "@/lib/i18n";

const themeListeners = new Set<() => void>();
function subscribeTheme(cb: () => void) {
  themeListeners.add(cb);
  return () => themeListeners.delete(cb);
}
function getThemeSnapshot() {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

export function Navbar() {
  const { currentUser: user, unreadCount: unread } = useEmprendimientoStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => false);
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  function toggleTheme() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("sai_theme", next ? "dark" : "light");
    } catch {
      // ignore
    }
    themeListeners.forEach((cb) => cb());
  }

  function handleLogout() {
    logoutAccount();
    setMobileOpen(false);
    router.push("/");
    router.refresh();
  }

  const navLinks =
    user?.role === "ALLY"
      ? [
          { href: "/aliado", label: t.nav.allyPanel },
          { href: "/aliado/convocatorias/nueva", label: t.nav.postProgram },
          { href: "/aliado/proyectos", label: t.nav.discoverVentures },
          { href: "/", label: t.nav.viewPortal },
        ]
      : user?.role === "ADMIN"
      ? [
          { href: "/admin", label: t.nav.adminPanel },
          { href: "/", label: t.nav.viewPortal },
        ]
      : user?.role === "ENTREPRENEUR"
      ? [
          { href: "/", label: t.nav.explorePrograms },
          { href: "/emprendedor/mi-proyecto", label: t.nav.myProject },
          { href: "/emprendedor/postulaciones", label: t.nav.myApps },
          { href: "/emprendedor/guardados", label: t.nav.savedAlerts },
          { href: "/guias", label: t.nav.guides },
        ]
      : [
          { href: "/#convocatorias", label: t.nav.explorePrograms },
          { href: "/emprendedor/mi-proyecto", label: t.nav.ventureStudio },
          { href: "/oportunidades/sin-capital", label: t.nav.noCapital },
          { href: "/oportunidades/capital-semilla", label: t.nav.seedCapital },
          { href: "/guias", label: t.nav.guides },
          { href: "/registro?tipo=aliado", label: t.nav.forAllies },
        ];

  const desktopGuestLinks = [
    { href: "/#convocatorias", label: t.nav.explorePrograms },
    { href: "/emprendedor/mi-proyecto", label: t.nav.ventureStudio },
    { href: "/guias", label: t.nav.guides },
    { href: "/registro?tipo=aliado", label: t.nav.forAllies },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#4da1d6] via-[#e87a90] to-[#f3c84b] text-base font-bold text-white shadow-sm">
            S
          </span>
          <div className="leading-tight">
            <span className="hidden sm:block text-[9px] font-semibold uppercase tracking-wider text-slate-500">
              {t.brandSub}
            </span>
            <span className="whitespace-nowrap text-base font-bold tracking-tight text-slate-900">
              SAI <span className="text-[#f26b44]">Emprendimiento</span>
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-4 text-sm font-medium text-slate-600 md:flex">
          {(user ? navLinks : desktopGuestLinks).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap transition-colors hover:text-[#f26b44] ${
                pathname === link.href ? "font-semibold text-[#f26b44]" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={SAI_EMPLEO_URL}
            className="inline-flex items-center gap-1 whitespace-nowrap text-slate-600 hover:text-[#f26b44] transition-colors"
          >
            {t.nav.saiEmpleo}
            <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={SAI_WEB_URL}
            className="hidden xl:inline-flex items-center gap-1 whitespace-nowrap text-slate-600 hover:text-[#f26b44] transition-colors"
          >
            {t.nav.fundacionWeb}
            <ExternalLink className="h-3 w-3" />
          </a>
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Cambiar idioma"
            title={lang === "es" ? "Switch to English" : "Cambiar a Español"}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44] transition-colors"
          >
            <Globe className="h-3.5 w-3.5 text-[#f26b44]" />
            {lang === "es" ? "EN" : "ES"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Cambiar tema"
            title={isDark ? "Cambiar a modo claro" : "Cambiar a Azul Medianoche"}
            className="rounded-full border border-slate-200 p-2 text-slate-600 hover:border-[#f26b44] hover:text-[#f26b44] transition-colors"
          >
            {isDark ? <Sun className="h-4 w-4 text-[#f3c84b]" /> : <Moon className="h-4 w-4" />}
          </button>
          {user ? (
            <>
              <Link
                href="/notificaciones"
                className="relative rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-[#f26b44] hover:text-[#f26b44]"
                title="Notificaciones"
              >
                <Bell className="h-4 w-4" />
                {unread > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f26b44] px-1 text-[10px] font-bold text-white">
                    {unread}
                  </span>
                )}
              </Link>
              <span className="flex items-center gap-1.5 rounded-lg bg-[#fff7ed] px-3 py-1.5 text-xs font-semibold text-[#f26b44] border border-orange-200">
                <User className="h-3.5 w-3.5" />
                {user.name.split(" ")[0]}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-red-300 hover:text-red-600 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                {t.nav.logout}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="whitespace-nowrap rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44] transition-colors"
              >
                {t.nav.login}
              </Link>
              <Link
                href="/registro"
                className="whitespace-nowrap rounded-full bg-[#f26b44] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#dc552e] transition-colors"
              >
                {t.nav.signup}
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Cambiar idioma"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-700"
          >
            <Globe className="h-3.5 w-3.5 text-[#f26b44]" />
            {lang === "es" ? "EN" : "ES"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Cambiar tema"
            className="rounded-lg border border-slate-300 bg-white p-2 text-slate-700"
          >
            {isDark ? <Sun className="h-4 w-4 text-[#f3c84b]" /> : <Moon className="h-4 w-4" />}
          </button>
          {user && (
            <Link
              href="/notificaciones"
              className="relative rounded-lg border border-slate-200 p-2 text-slate-600"
            >
              <Bell className="h-4 w-4" />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f26b44] px-1 text-[10px] font-bold text-white">
                  {unread}
                </span>
              )}
            </Link>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menú"
            aria-expanded={mobileOpen}
            className="cursor-pointer touch-manipulation rounded-lg border border-slate-300 bg-white p-2.5 text-slate-700 active:bg-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-[61px] z-40 bg-black/30 md:hidden"
          />
          <div className="fixed inset-x-0 top-[61px] z-50 border-t border-slate-200 bg-white px-4 py-4 shadow-xl md:hidden max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-slate-700 hover:bg-[#fff7ed] hover:text-[#f26b44]"
                >
                  <Rocket className="h-4 w-4 text-[#f26b44]" />
                  {link.label}
                </Link>
              ))}
              <a
                href={SAI_EMPLEO_URL}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg px-2 py-2 text-sm font-semibold text-slate-700 hover:bg-[#fff7ed]"
              >
                <span className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#4da1d6]" />
                  {t.nav.saiEmpleo}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={SAI_WEB_URL}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg px-2 py-2 text-sm font-semibold text-[#f26b44] hover:bg-[#fff7ed]"
              >
                <span className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  {t.nav.fundacionWeb}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <div className="border-t border-slate-100 pt-3 flex flex-col gap-2">
                {user ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700"
                  >
                    {t.nav.logoutFull} ({user.name})
                  </button>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-700"
                    >
                      {t.nav.login}
                    </Link>
                    <Link
                      href="/registro"
                      onClick={() => setMobileOpen(false)}
                      className="w-full rounded-lg bg-[#f26b44] px-4 py-2.5 text-center text-sm font-semibold text-white"
                    >
                      {t.nav.signupFree}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
