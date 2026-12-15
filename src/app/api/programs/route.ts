import { NextResponse } from "next/server";
import { FUNDING_RANGES } from "@/lib/colombia";
import { INITIAL_PROGRAMS } from "@/lib/programs";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const department = (searchParams.get("department") || "").trim();
  const modality = (searchParams.get("modality") || "").trim();
  const stage = (searchParams.get("stage") || "").trim();
  const sector = (searchParams.get("sector") || "").trim();
  const fundingType = (searchParams.get("fundingType") || "").trim();
  const fundingRange = (searchParams.get("fundingRange") || "").trim();
  const noCapital = searchParams.get("noCapital") === "true";
  const sort = searchParams.get("sort") || "recent";

  let list = INITIAL_PROGRAMS.filter((p) => p.status === "PUBLISHED");

  if (q) {
    list = list.filter((p) =>
      `${p.title} ${p.description} ${p.sector} ${p.ally.name} ${p.benefits}`
        .toLowerCase()
        .includes(q)
    );
  }

  if (department && department !== "Toda Colombia") {
    if (department === "Solo Virtual") {
      list = list.filter((p) => p.modality === "Virtual Nacional");
    } else {
      list = list.filter(
        (p) => p.department === department || p.modality === "Virtual Nacional"
      );
    }
  }

  if (modality) list = list.filter((p) => p.modality === modality);
  if (stage) list = list.filter((p) => p.stage === stage);
  if (sector) list = list.filter((p) => p.sector === sector);
  if (fundingType) list = list.filter((p) => p.fundingType === fundingType);
  if (noCapital) list = list.filter((p) => p.noInitialCapitalRequired);

  if (fundingRange) {
    const r = FUNDING_RANGES.find((item) => item.id === fundingRange);
    if (r) {
      if (r.id === "MENTORSHIP_ONLY") {
        list = list.filter((p) => (p.fundingMaxCop ?? 0) === 0);
      } else {
        list = list.filter((p) => {
          const maxVal = p.fundingMaxCop ?? 0;
          const minVal = p.fundingMinCop ?? 0;
          if (r.min > 0 && maxVal < r.min) return false;
          if (r.max !== null && minVal > r.max) return false;
          return true;
        });
      }
    }
  }

  list.sort((a, b) => {
    if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
    if (sort === "funding") {
      return (b.fundingMaxCop ?? 0) - (a.fundingMaxCop ?? 0);
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return NextResponse.json({ programs: list });
}
