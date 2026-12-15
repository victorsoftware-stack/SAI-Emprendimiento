import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sai-emprendimiento.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "SAI Emprendimiento | Fundación SAI — Emprende en Colombia",
  description:
    "Plataforma de la Fundación SAI para convertir ideas en negocios sostenibles: Copiloto IA, Lean Canvas, simulador financiero en COP, ruta legal colombiana y convocatorias de capital semilla.",
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "SAI Emprendimiento · Fundación SAI",
    title: "SAI Emprendimiento | Fundación SAI — Emprende en Colombia",
    description:
      "Crea tu Lean Canvas, calcula tu punto de equilibrio en pesos colombianos y postula a Fondo Emprender, mentorías gratuitas y capital semilla en Colombia.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SAI Emprendimiento | Fundación SAI — Emprende en Colombia",
    description:
      "Herramientas gratuitas con IA, simulador financiero, formalización y convocatorias de capital semilla en Colombia.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('sai_theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
