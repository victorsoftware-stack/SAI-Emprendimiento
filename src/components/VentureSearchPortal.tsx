"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  Calculator,
  Compass,
  FileCheck2,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  DEPARTMENT_NAMES,
  formatCop,
  FUNDING_RANGES,
  FUNDING_TYPES,
  POPULAR_VENTURE_IDEAS,
  SUPPORT_MODALITIES,
  VENTURE_SECTORS,
  VENTURE_STAGES,
} from "@/lib/colombia";
import { computeProgramMatch } from "@/lib/match";
import {
  toggleSavedProgram,
  useEmprendimientoStore,
} from "@/lib/emprendimiento-store";
import { translateCatalogValue, useLanguage } from "@/lib/i18n";

export function VentureSearchPortal() {
  const { state, activeVenture, savedIds } = useEmprendimientoStore();
  const [q, setQ] = useState("");
  const [department, setDepartment] = useState("Toda Colombia");
  const [modality, setModality] = useState("");
  const [stage, setStage] = useState("");
  const [sector, setSector] = useState("");
  const [fundingType, setFundingType] = useState("");
  const [fundingRange, setFundingRange] = useState("");
  const [noCapital, setNoCapital] = useState(false);
  const [sort, setSort] = useState<"recent" | "funding">("recent");
  const [showFilters, setShowFilters] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [nowMs, setNowMs] = useState<number | null>(null);
  const { lang, t } = useLanguage();

  useEffect(() => {
    const id = setTimeout(() => setNowMs(Date.now()), 0);
    return () => clearTimeout(id);
  }, []);

  const activeFilterCount = [
    stage,
    fundingRange,
    modality,
    sector,
    fundingType,
    noCapital ? "1" : "",
  ].filter(Boolean).length;

  function formatRelativeDate(iso: string) {
    if (!nowMs) return t.programs.today;
    const diffDays = Math.floor(
      (nowMs - new Date(iso).getTime()) / (1000 * 60 * 60 * 24)
    );
    if (diffDays <= 0) return t.programs.today;
    if (diffDays === 1) return t.programs.yesterday;
    return t.programs.daysAgo.replace("{n}", String(diffDays));
  }

  const filteredPrograms = useMemo(() => {
    const cleanQ = q.trim().toLowerCase();
    let list = state.programs.filter((p) => p.status === "PUBLISHED");

    if (cleanQ) {
      list = list.filter((p) =>
        `${p.title} ${p.description} ${p.sector} ${p.ally.name} ${p.benefits} ${p.stage}`
          .toLowerCase()
          .includes(cleanQ)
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

    const withScore = list.map((p) => ({
      ...p,
      matchScore: computeProgramMatch(
        {
          name: activeVenture.name,
          sector: activeVenture.sector,
          stage: activeVenture.stage,
          department: activeVenture.department,
          problem: activeVenture.problem,
          valueProposition: activeVenture.valueProposition,
          initialInvestmentCop: activeVenture.initialInvestmentCop,
        },
        p
      ),
    }));

    withScore.sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      if (sort === "funding") {
        return (b.fundingMaxCop ?? 0) - (a.fundingMaxCop ?? 0);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return withScore;
  }, [
    state.programs,
    q,
    department,
    modality,
    stage,
    sector,
    fundingType,
    fundingRange,
    noCapital,
    sort,
    activeVenture,
  ]);

  function clearAllFilters() {
    setQ("");
    setDepartment("Toda Colombia");
    setModality("");
    setStage("");
    setSector("");
    setFundingType("");
    setFundingRange("");
    setNoCapital(false);
  }

  return (
    <>
      {/* Hero + Buscador */}
      <section className="sai-hero-bg border-b border-slate-200 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-700 shadow-xs">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#4da1d6]" />
              <span className="h-2 w-2 rounded-full bg-[#e87a90]" />
              <span className="h-2 w-2 rounded-full bg-[#f3c84b]" />
            </span>
            {t.hero.badge}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            {t.hero.titlePre}
            <span className="sai-gradient-text">{t.hero.titleGrad}</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            {t.hero.subtitle}
          </p>

          {/* Search Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setShowSuggestions(false);
              document
                .getElementById("convocatorias")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mx-auto mt-7 flex max-w-4xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-md sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={q}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                onChange={(e) => {
                  setQ(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder={t.hero.searchPlaceholder}
                className="w-full rounded-xl bg-slate-50 pl-10 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#f26b44]/30"
              />
              {showSuggestions && (
                <div className="absolute left-0 right-0 top-full z-40 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 text-left shadow-xl">
                  <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#f26b44]">
                    {t.hero.popularIdeasTitle}
                  </p>
                  <div className="divide-y divide-slate-100">
                    {POPULAR_VENTURE_IDEAS.filter((idea) =>
                      q.trim()
                        ? idea.toLowerCase().includes(q.trim().toLowerCase())
                        : true
                    ).map((idea) => (
                      <button
                        key={idea}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          setQ(idea.split(" ")[0]);
                          setShowSuggestions(false);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-[#fff7ed] hover:text-[#f26b44]"
                      >
                        <Search className="h-3.5 w-3.5 text-slate-400" />
                        {idea}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="sm:w-60">
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#f26b44]/30"
              >
                <option value="Toda Colombia">{t.hero.allColombia}</option>
                <option value="Solo Virtual">{t.hero.virtualOnly}</option>
                {DEPARTMENT_NAMES.map((dep) => (
                  <option key={dep} value={dep}>
                    {dep}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-[#f26b44] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#dc552e] transition-colors sm:w-auto"
            >
              {t.hero.searchBtn}
            </button>
          </form>

          {/* Quick Filters */}
          <div className="mt-5 flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible">
            <button
              type="button"
              onClick={() => setNoCapital((prev) => !prev)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                noCapital
                  ? "border-[#f26b44] bg-[#f26b44] text-white"
                  : "border-orange-200 bg-[#fff7ed] text-[#f26b44] hover:bg-[#f26b44] hover:text-white"
              }`}
            >
              {t.filters.noCapital}
            </button>
            <button
              type="button"
              onClick={() =>
                setFundingType((prev) =>
                  prev === "Capital semilla condonable" ? "" : "Capital semilla condonable"
                )
              }
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                fundingType === "Capital semilla condonable"
                  ? "border-[#f26b44] bg-[#f26b44] text-white"
                  : "border-orange-200 bg-[#fff7ed] text-[#f26b44] hover:bg-[#f26b44] hover:text-white"
              }`}
            >
              {t.filters.seedCapital}
            </button>
            <button
              type="button"
              onClick={() => setQ((prev) => (prev === "SENA" ? "" : "SENA"))}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                q === "SENA"
                  ? "border-[#f26b44] bg-[#f26b44] text-white"
                  : "border-orange-200 bg-[#fff7ed] text-[#f26b44] hover:bg-[#f26b44] hover:text-white"
              }`}
            >
              {t.filters.fondoEmprender}
            </button>
            <button
              type="button"
              onClick={() =>
                setModality((prev) =>
                  prev === "Virtual Nacional" ? "" : "Virtual Nacional"
                )
              }
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                modality === "Virtual Nacional"
                  ? "border-[#f26b44] bg-[#f26b44] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44]"
              }`}
            >
              {t.filters.virtual100}
            </button>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#f26b44]" />
              {t.filters.moreFilters}
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-[#f26b44] px-1.5 py-0.2 text-[10px] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Expandable filter panel */}
          {showFilters && (
            <div className="mx-auto mt-4 grid max-w-5xl grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs sm:grid-cols-3 lg:grid-cols-6">
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  {t.filters.stage}
                </label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="">{t.filters.anyStage}</option>
                  {VENTURE_STAGES.map((st) => (
                    <option key={st} value={st}>
                      {translateCatalogValue(lang, st)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  {t.filters.fundingRange}
                </label>
                <select
                  value={fundingRange}
                  onChange={(e) => setFundingRange(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="">{t.filters.anyFunding}</option>
                  {FUNDING_RANGES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  {t.filters.sector}
                </label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="">{t.filters.allM}</option>
                  {VENTURE_SECTORS.map((s) => (
                    <option key={s} value={s}>
                      {translateCatalogValue(lang, s)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  {t.filters.modality}
                </label>
                <select
                  value={modality}
                  onChange={(e) => setModality(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="">{t.filters.all}</option>
                  {SUPPORT_MODALITIES.map((m) => (
                    <option key={m} value={m}>
                      {translateCatalogValue(lang, m)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  {t.filters.fundingType}
                </label>
                <select
                  value={fundingType}
                  onChange={(e) => setFundingType(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="">{t.filters.allM}</option>
                  {FUNDING_TYPES.map((ft) => (
                    <option key={ft} value={ft}>
                      {translateCatalogValue(lang, ft)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  {t.filters.sortBy}
                </label>
                <select
                  value={sort}
                  onChange={(e) =>
                    setSort(e.target.value === "funding" ? "funding" : "recent")
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="recent">{t.filters.recent}</option>
                  <option value="funding">{t.filters.highestFunding}</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Caja de herramientas prácticas para emprender hoy */}
      <section className="border-b border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#f26b44]">
                {t.toolsBanner.eyebrow}
              </span>
              <h2 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                {t.toolsBanner.title}
              </h2>
            </div>
            <Link
              href="/emprendedor/mi-proyecto"
              className="inline-flex items-center gap-1.5 self-start rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-[#f26b44] transition-colors"
            >
              {t.toolsBanner.studioBtn} →
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/emprendedor/mi-proyecto?tab=ai"
              className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-xs hover:border-[#f26b44] transition-all"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff7ed] text-[#f26b44]">
                <Sparkles className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-slate-900 group-hover:text-[#f26b44]">
                {t.toolsBanner.aiBtn}
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                {t.toolsBanner.aiDesc}
              </p>
            </Link>

            <Link
              href="/emprendedor/mi-proyecto?tab=simulator"
              className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-xs hover:border-[#4da1d6] transition-all"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-[#4da1d6]">
                <Calculator className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-slate-900 group-hover:text-[#4da1d6]">
                {t.toolsBanner.simBtn}
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                {t.toolsBanner.simDesc}
              </p>
            </Link>

            <Link
              href="/emprendedor/mi-proyecto?tab=legal"
              className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-xs hover:border-[#b84a7c] transition-all"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-pink-50 text-[#b84a7c]">
                <FileCheck2 className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-slate-900 group-hover:text-[#b84a7c]">
                {t.toolsBanner.legalBtn}
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                {t.toolsBanner.legalDesc}
              </p>
            </Link>

            <Link
              href="/guias"
              className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-xs hover:border-[#f26b44] transition-all"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Compass className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-slate-900 group-hover:text-[#f26b44]">
                {t.toolsBanner.quizBtn}
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                {t.toolsBanner.quizDesc}
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Resultados de Convocatorias */}
      <section id="convocatorias" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              {t.programs.availableTitle}
            </h2>
            <p className="text-sm text-slate-600">
              {filteredPrograms.length}{" "}
              {filteredPrograms.length === 1
                ? t.programs.foundSingular
                : t.programs.foundPlural}
              {activeVenture.name ? ` · Calculando afinidad para "${activeVenture.name}"` : ""}
            </p>
          </div>
          {(q ||
            department !== "Toda Colombia" ||
            modality ||
            stage ||
            sector ||
            fundingType ||
            fundingRange ||
            noCapital) && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs font-semibold text-[#f26b44] hover:underline"
            >
              {t.filters.clearFilters}
            </button>
          )}
        </div>

        {filteredPrograms.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
            <p className="text-sm font-semibold text-slate-700">
              {t.programs.emptyTitle}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {t.programs.emptySub}
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredPrograms.map((prog) => {
              const isSaved = savedIds.includes(prog.id);
              const fundingSummary =
                prog.fundingLabel ||
                (prog.fundingMaxCop
                  ? `${formatCop(prog.fundingMinCop ?? 0)} - ${formatCop(prog.fundingMaxCop)}`
                  : translateCatalogValue(lang, prog.fundingType));
              const initials = prog.ally.name
                .split(" ")
                .slice(0, 2)
                .map((w) => w[0])
                .join("")
                .toUpperCase();

              return (
                <article
                  key={prog.id}
                  className={`relative overflow-hidden flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition-all hover:shadow-md ${
                    prog.isFeatured
                      ? "border-[#f26b44]/50 bg-[#fff7ed]/40"
                      : "border-slate-200 bg-white hover:border-[#f26b44]/50"
                  }`}
                >
                  {prog.isFeatured && (
                    <span className="sai-featured-bar absolute inset-x-0 top-0 h-1" />
                  )}
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-[#fff7ed] text-xs font-bold text-[#f26b44]">
                          {initials}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            {prog.isFeatured && (
                              <span className="rounded-full bg-[#f26b44] px-2.5 py-0.5 text-[11px] font-bold text-white">
                                {t.programs.featured}
                              </span>
                            )}
                            <span className="text-xs text-slate-400">
                              {formatRelativeDate(prog.createdAt)}
                            </span>
                          </div>
                          <Link
                            href={`/programas/${prog.id}`}
                            className="block text-base font-bold text-slate-900 hover:text-[#f26b44] sm:text-lg leading-snug"
                          >
                            {prog.title}
                          </Link>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-600 sm:text-sm">
                            <span className="font-medium text-slate-800">
                              {prog.ally.name}
                            </span>
                            {prog.ally.isVerified && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#f26b44]">
                                <ShieldCheck className="h-3.5 w-3.5" /> {t.programs.verified}
                              </span>
                            )}
                            {prog.ally.isAllyBadge && (
                              <span className="sai-ally-badge rounded-full px-2 py-0.5 text-[11px] font-semibold">
                                {t.programs.allySai}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                          {translateCatalogValue(lang, prog.modality)}
                        </span>
                        {prog.noInitialCapitalRequired && (
                          <span className="rounded-lg bg-[#fff7ed] border border-orange-200 px-2 py-0.5 text-xs font-semibold text-[#f26b44]">
                            {t.programs.noCapBadge}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="mt-3 line-clamp-2 text-xs text-slate-600 leading-relaxed">
                      {prog.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-600 sm:text-sm">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#f26b44]" />
                        {prog.city}, {prog.department}
                      </span>
                      <span>·</span>
                      <span className="font-semibold text-slate-900">{fundingSummary}</span>
                      <span>·</span>
                      <span>{prog.deadlineLabel}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs text-slate-500">
                        {translateCatalogValue(lang, prog.stage)}
                      </span>
                      {typeof prog.matchScore === "number" && (
                        <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                          {prog.matchScore}{t.programs.match}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSavedProgram(prog.id)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          isSaved
                            ? "border-[#f26b44] bg-[#fff7ed] text-[#f26b44]"
                            : "border-slate-200 text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44]"
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                        {isSaved ? t.programs.saved : t.programs.save}
                      </button>
                      <Link
                        href={`/programas/${prog.id}`}
                        className="rounded-full bg-[#f26b44] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#dc552e] transition-colors"
                      >
                        {t.programs.viewApply}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Franja de confianza y Cómo funciona en 3 pasos */}
      <section className="border-t border-slate-200 bg-slate-50 py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600 sm:gap-8">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#f26b44]" />
              {t.howItWorks.trust1}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#4da1d6]" />
              {t.howItWorks.trust2}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#f3c84b]" />
              {t.howItWorks.trust3}
            </span>
          </div>

          <div>
            <h2 className="text-center text-lg font-bold text-slate-900 sm:text-xl">
              {t.howItWorks.title}
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {t.howItWorks.steps.map((st) => (
                <div
                  key={st.num}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#fff7ed] text-xs font-bold text-[#f26b44] border border-orange-200">
                    {st.num}
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-slate-900">{st.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
