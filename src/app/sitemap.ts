import type { MetadataRoute } from "next";
import { INITIAL_PROGRAMS } from "@/lib/programs";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://sai-emprendimiento.vercel.app";

  const staticRoutes = [
    "",
    "/emprendedor/mi-proyecto",
    "/guias",
    "/politica-de-privacidad",
    "/terminos-y-condiciones",
    "/oportunidades/bogota",
    "/oportunidades/medellin",
    "/oportunidades/cali",
    "/oportunidades/barranquilla",
    "/oportunidades/bucaramanga",
    "/oportunidades/virtual",
    "/oportunidades/capital-semilla",
    "/oportunidades/sin-capital",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const programRoutes = INITIAL_PROGRAMS.map((p) => ({
    url: `${baseUrl}/programas/${p.id}`,
    lastModified: new Date(p.createdAt),
  }));

  return [...staticRoutes, ...programRoutes];
}
