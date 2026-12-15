"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  Building2,
  CheckCircle2,
  Flag,
  MapPin,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeFooter } from "@/components/HomeFooterSections";
import { computeProgramMatch } from "@/lib/match";
import {
  reportVentureProgram,
  submitProgramApplication,
  toggleSavedProgram,
  useEmprendimientoStore,
} from "@/lib/emprendimiento-store";
import { translateCatalogValue, useLanguage } from "@/lib/i18n";

export default function ProgramDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { lang, t } = useLanguage();
  const { state, currentUser, activeVenture, savedIds } = useEmprendimientoStore();

  const [coverPitch, setCoverPitch] = useState("");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [applying, setApplying] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [showReport, setShowReport] = useState(false);
  const [reportReason, setReportReason] = useState("");

  const program = state.programs.find((p) => p.id === id);

  if (!program) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="mx-auto max-w-4xl flex-1 px-4 py-12 text-center">
          <p className="text-base font-semibold text-slate-800">
            {t.programDetail.notFound}
          </p>
          <Link
            href="/"
            className="mt-4 inline-block text-sm font-semibold text-[#f26b44] hover:underline"
          >
            {t.programDetail.backHome}
          </Link>
        </main>
        <HomeFooter />
      </div>
    );
  }

  const isSaved = savedIds.includes(program.id);
  const hasApplied = Boolean(
    currentUser &&
      state.applications.some(
        (a) =>
          a.programId === program.id &&
          a.applicantId === currentUser.id &&
          a.status !== "WITHDRAWN"
      )
  );
  const matchScore = computeProgramMatch(
    {
      name: activeVenture.name,
      sector: activeVenture.sector,
      stage: activeVenture.stage,
      department: activeVenture.department,
      problem: activeVenture.problem,
      valueProposition: activeVenture.valueProposition,
      initialInvestmentCop: activeVenture.initialInvestmentCop,
    },
    program
  );

  function handleApply(e: React.FormEvent) {
    e.preventDefault();
    if (!program) return;
    if (!currentUser) {
      router.push("/login");
      return;
    }
    setApplying(true);
    setFeedback("");
    const screeningAnswers = program.screeningQuestions.map((q, idx) => ({
      question: q,
      answer: answers[idx] || "",
    }));
    const res = submitProgramApplication({
      programId: program.id,
      coverPitch,
      screeningAnswers,
    });
    setApplying(false);
    if (res.ok) {
      setFeedback(t.programDetail.applySuccess);
    } else {
      setFeedback(res.error || t.programDetail.applyError);
    }
  }

  function handleReport(e: React.FormEvent) {
    e.preventDefault();
    if (!program || !reportReason.trim()) return;
    reportVentureProgram(program.id, reportReason);
    setShowReport(false);
    setReportReason("");
    setFeedback(t.programDetail.reportSuccess);
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#f26b44]"
        >
          <ArrowLeft className="h-4 w-4" /> {t.programDetail.back}
        </Link>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Columna Principal */}
          <div className="lg:col-span-7 space-y-6">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    {program.isFeatured && (
                      <span className="rounded-full bg-[#f26b44] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        {t.programs.featured}
                      </span>
                    )}
                    {program.noInitialCapitalRequired && (
                      <span className="rounded-full border border-orange-200 bg-[#fff7ed] px-2.5 py-0.5 text-[11px] font-bold text-[#f26b44]">
                        {t.programs.noCapBadge}
                      </span>
                    )}
                    {typeof matchScore === "number" && (
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                        {matchScore}{t.programs.match}
                      </span>
                    )}
                  </div>
                  <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    {program.title}
                  </h1>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                      <Building2 className="h-4 w-4 text-[#f26b44]" />
                      {program.ally.name}
                    </span>
                    {program.ally.isVerified && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#f26b44]">
                        <ShieldCheck className="h-4 w-4" />
                        {t.programDetail.verifiedAlly}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSavedProgram(program.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isSaved
                      ? "border-[#f26b44] bg-[#fff7ed] text-[#f26b44]"
                      : "border-slate-200 text-slate-700 hover:border-[#f26b44] hover:text-[#f26b44]"
                  }`}
                >
                  <Bookmark className="h-4 w-4" />
                  {isSaved ? t.programs.saved : t.programs.save}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-xs sm:grid-cols-3">
                <div>
                  <span className="text-slate-500">{t.programDetail.location}</span>
                  <p className="mt-0.5 font-semibold text-slate-900 flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#f26b44]" />
                    {program.city}, {program.department}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">{t.programDetail.modality}</span>
                  <p className="mt-0.5 font-semibold text-slate-900">
                    {translateCatalogValue(lang, program.modality)}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">{t.programDetail.stage}</span>
                  <p className="mt-0.5 font-semibold text-slate-900">
                    {translateCatalogValue(lang, program.stage)}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">{t.programDetail.fundingType}</span>
                  <p className="mt-0.5 font-semibold text-slate-900">
                    {translateCatalogValue(lang, program.fundingType)}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-2">
                  <span className="text-slate-500">{t.programDetail.funding}</span>
                  <p className="mt-0.5 font-bold text-[#f26b44]">{program.fundingLabel}</p>
                </div>
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  {t.programDetail.descriptionTitle}
                </h2>
                <p className="mt-2 whitespace-pre-line text-sm text-slate-700 leading-relaxed">
                  {program.description}
                </p>
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  {t.programDetail.requirementsTitle}
                </h2>
                <p className="mt-2 whitespace-pre-line text-sm text-slate-700 leading-relaxed">
                  {program.requirements}
                </p>
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  {t.programDetail.benefitsTitle}
                </h2>
                <p className="mt-2 whitespace-pre-line text-sm text-slate-700 leading-relaxed">
                  {program.benefits}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4 flex items-center justify-between text-xs text-slate-500">
                <span>Cierre / Vigencia: {program.deadlineLabel}</span>
                <button
                  type="button"
                  onClick={() => setShowReport(!showReport)}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-red-600"
                >
                  <Flag className="h-3.5 w-3.5" /> {t.programDetail.reportBtn}
                </button>
              </div>

              {showReport && (
                <form
                  onSubmit={handleReport}
                  className="rounded-xl border border-red-200 bg-red-50/50 p-4 space-y-3"
                >
                  <textarea
                    required
                    rows={2}
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    placeholder={t.programDetail.reportPlaceholder}
                    className="w-full rounded-lg border border-red-200 bg-white px-3 py-2 text-xs focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    {t.programDetail.sendReport}
                  </button>
                </form>
              )}
            </article>
          </div>

          {/* Columna Lateral: Postulación */}
          <div className="lg:col-span-5 space-y-5">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-[#f26b44]" />
                <h2 className="text-lg font-bold text-slate-900">
                  {t.programDetail.applyTitle}
                </h2>
              </div>

              {/* Resumen del proyecto activo que se adjunta */}
              <div className="rounded-xl border border-orange-200 bg-[#fff7ed]/60 p-3.5 text-xs space-y-1.5">
                <p className="font-semibold text-slate-600">
                  {t.programDetail.activeVentureLabel}
                </p>
                <p className="text-sm font-bold text-slate-900">{activeVenture.name}</p>
                <p className="text-slate-600">
                  {activeVenture.sector} · {activeVenture.city} ({activeVenture.stage})
                </p>
                <Link
                  href="/emprendedor/mi-proyecto"
                  className="inline-block font-semibold text-[#f26b44] hover:underline"
                >
                  {t.programDetail.editVentureLink} →
                </Link>
              </div>

              {feedback && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-800">
                  {feedback}
                </div>
              )}

              {hasApplied ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
                  <p className="text-sm font-semibold text-emerald-900">
                    {t.programDetail.alreadyApplied}
                  </p>
                  <Link
                    href="/emprendedor/postulaciones"
                    className="inline-block rounded-full bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    {t.programDetail.viewAppStatus}
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  {program.screeningQuestions.map((question, idx) => (
                    <div key={question}>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {question}
                      </label>
                      <input
                        type="text"
                        required
                        value={answers[idx] || ""}
                        onChange={(e) =>
                          setAnswers({ ...answers, [idx]: e.target.value })
                        }
                        placeholder={t.programDetail.answerPlaceholder}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-[#f26b44] focus:outline-none"
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.programDetail.coverLetterLabel}
                    </label>
                    <textarea
                      rows={3}
                      value={coverPitch}
                      onChange={(e) => setCoverPitch(e.target.value)}
                      placeholder={t.programDetail.coverLetterPlaceholder}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-[#f26b44] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={applying}
                    className="w-full rounded-full bg-[#f26b44] py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#dc552e] disabled:opacity-60 transition-colors"
                  >
                    {applying
                      ? t.programDetail.sending
                      : currentUser
                      ? t.programDetail.sendApplication
                      : "Iniciar sesión y postular"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
