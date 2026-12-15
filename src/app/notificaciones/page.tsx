"use client";

import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import {
  markAllNotificationsRead,
  markNotificationRead,
  useEmprendimientoStore,
} from "@/lib/emprendimiento-store";

export default function NotificationsPage() {
  const { state, currentUser } = useEmprendimientoStore();

  const myNotifs = currentUser
    ? state.notifications.filter((n) => n.userId === currentUser.id)
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
            <Bell className="h-6 w-6 text-[#f26b44]" /> Notificaciones
          </h1>
          {currentUser && myNotifs.some((n) => !n.isRead) && (
            <button
              type="button"
              onClick={() => markAllNotificationsRead(currentUser.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#f26b44]"
            >
              <CheckCheck className="h-4 w-4 text-[#f26b44]" /> Marcar todas leídas
            </button>
          )}
        </div>

        {!currentUser ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            Inicia sesión para consultar tus notificaciones y avisos de mentorías.
          </div>
        ) : myNotifs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            No tienes notificaciones nuevas por ahora.
          </div>
        ) : (
          <div className="space-y-3">
            {myNotifs.map((n) => (
              <div
                key={n.id}
                onClick={() => markNotificationRead(n.id)}
                className={`rounded-2xl border p-4 shadow-xs transition-colors ${
                  n.isRead
                    ? "border-slate-200 bg-white"
                    : "border-orange-200 bg-[#fff7ed]/60"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{n.title}</p>
                    <p className="mt-1 text-xs text-slate-600">{n.body}</p>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    {new Date(n.createdAt).toLocaleDateString("es-CO")}
                  </span>
                </div>
                {n.link && (
                  <Link
                    href={n.link}
                    className="mt-2 inline-block text-xs font-semibold text-[#f26b44] hover:underline"
                  >
                    Ver detalle →
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
      <HomeFooter />
    </div>
  );
}
