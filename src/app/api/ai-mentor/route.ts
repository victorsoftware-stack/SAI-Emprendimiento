import { NextResponse } from "next/server";
import { analyzeVentureIdeaLocally, computeProgramMatch, type AiVenturePlan } from "@/lib/match";
import { INITIAL_PROGRAMS } from "@/lib/programs";
import { checkRateLimit, sanitizeText } from "@/lib/security";

const GEMINI_MODEL = "gemini-2.5-flash-lite";
const ONE_DAY_MS = 24 * 60 * 60_000;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  const rl = checkRateLimit(`ai-mentor:${ip}`, 15, ONE_DAY_MS);
  if (!rl.allowed) {
    return NextResponse.json(
      {
        error:
          "Alcanzaste el límite diario de análisis con el Copiloto IA. Puedes seguir ajustando tu Lean Canvas manualmente y volver mañana.",
      },
      { status: 429 }
    );
  }

  let body: { prompt?: unknown; department?: unknown; city?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo JSON inválido." }, { status: 400 });
  }

  const prompt = sanitizeText(body.prompt, 1500);
  const department = sanitizeText(body.department, 80) || "Bogotá D.C.";
  const city = sanitizeText(body.city, 80) || "Bogotá";

  if (prompt.length < 15) {
    return NextResponse.json(
      { error: "Cuéntanos un poco más sobre tu idea de negocio (mínimo 15 caracteres)." },
      { status: 400 }
    );
  }

  let plan: AiVenturePlan | null = null;
  let mode: "gemini" | "smart-local" = "smart-local";

  const apiKey = (
    process.env.GEMINI_API_KEY ||
    process.env.API_Key_Gemini_Free ||
    ""
  ).trim();

  if (apiKey) {
    const systemInstruction = [
      "Eres el Copiloto Emprendedor de la Fundación SAI en Colombia.",
      "Convierte la idea informal de un emprendedor en un Lean Canvas realista adaptado al mercado colombiano (valores en COP, canales como WhatsApp Business, Nequi/Daviplata, DIAN/Cámara de Comercio).",
      "Responde únicamente con JSON válido con esta estructura exacta:",
      "{",
      '  "name": "Nombre sugerido del proyecto",',
      '  "tagline": "Frase corta de valor (máx 90 chars)",',
      '  "sector": "Uno de: Alimentos y Gastronomía Local | Comercio Digital y E-commerce | Tecnología, Software y Servicios | Impacto Social y Comunitario | Economía Verde y Reciclaje | Agroindustria y Campo | Moda, Artesanías y Diseño | Educación y Tutorías | Turismo Comunitario y Cultura | Servicios Profesionales y Oficios",',
      '  "stage": "Idea inicial",',
      '  "problem": "Problema concreto del cliente",',
      '  "customerSegment": "Segmento de clientes específico",',
      '  "valueProposition": "Propuesta única de valor",',
      '  "solution": "Solución mínima viable para validar sin gastar mucho",',
      '  "channels": "Canales de venta y captación",',
      '  "revenueStreams": "Cómo entra el dinero y precios sugeridos en COP",',
      '  "costStructure": "Costos principales fijos y variables",',
      '  "keyMetrics": "2 o 3 métricas clave de seguimiento",',
      '  "unfairAdvantage": "Ventaja diferencial frente a competidores",',
      '  "suggestedInvestmentCop": 500000,',
      '  "suggestedUnitCostCop": 5000,',
      '  "suggestedUnitPriceCop": 12000,',
      '  "suggestedFixedMonthlyCop": 150000,',
      '  "suggestedMonthlyUnits": 60,',
      '  "firstWeekSteps": ["Paso 1 sin gastar mucho", "Paso 2", "Paso 3"]',
      "}",
    ].join("\n");

    try {
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Ciudad/Departamento: ${city}, ${department}.\nIdea del emprendedor: ${prompt}`,
                  },
                ],
              },
            ],
            generationConfig: {
              temperature: 0.45,
              maxOutputTokens: 900,
              responseMimeType: "application/json",
            },
          }),
        }
      );

      if (geminiRes.ok) {
        const geminiJson = await geminiRes.json();
        const rawText =
          geminiJson?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
        const parsed = JSON.parse(rawText) as Partial<AiVenturePlan>;
        if (parsed.name && parsed.problem && parsed.valueProposition) {
          const fallback = analyzeVentureIdeaLocally(prompt, department, city);
          plan = {
            name: sanitizeText(parsed.name, 90) || fallback.name,
            tagline: sanitizeText(parsed.tagline, 140) || fallback.tagline,
            sector: sanitizeText(parsed.sector, 80) || fallback.sector,
            stage: sanitizeText(parsed.stage, 60) || "Idea inicial",
            problem: sanitizeText(parsed.problem, 400) || fallback.problem,
            customerSegment:
              sanitizeText(parsed.customerSegment, 300) || fallback.customerSegment,
            valueProposition:
              sanitizeText(parsed.valueProposition, 350) || fallback.valueProposition,
            solution: sanitizeText(parsed.solution, 350) || fallback.solution,
            channels: sanitizeText(parsed.channels, 250) || fallback.channels,
            revenueStreams:
              sanitizeText(parsed.revenueStreams, 250) || fallback.revenueStreams,
            costStructure:
              sanitizeText(parsed.costStructure, 250) || fallback.costStructure,
            keyMetrics: sanitizeText(parsed.keyMetrics, 250) || fallback.keyMetrics,
            unfairAdvantage:
              sanitizeText(parsed.unfairAdvantage, 250) || fallback.unfairAdvantage,
            suggestedInvestmentCop:
              Number(parsed.suggestedInvestmentCop) || fallback.suggestedInvestmentCop,
            suggestedUnitCostCop:
              Number(parsed.suggestedUnitCostCop) || fallback.suggestedUnitCostCop,
            suggestedUnitPriceCop:
              Number(parsed.suggestedUnitPriceCop) || fallback.suggestedUnitPriceCop,
            suggestedFixedMonthlyCop:
              Number(parsed.suggestedFixedMonthlyCop) || fallback.suggestedFixedMonthlyCop,
            suggestedMonthlyUnits:
              Number(parsed.suggestedMonthlyUnits) || fallback.suggestedMonthlyUnits,
            firstWeekSteps: Array.isArray(parsed.firstWeekSteps) && parsed.firstWeekSteps.length > 0
              ? parsed.firstWeekSteps.slice(0, 3).map((s) => sanitizeText(s, 220))
              : fallback.firstWeekSteps,
          };
          mode = "gemini";
        }
      }
    } catch {
      // Fallback to smart local analyzer below
    }
  }

  if (!plan) {
    plan = analyzeVentureIdeaLocally(prompt, department, city);
    mode = "smart-local";
  }

  const recommendations = INITIAL_PROGRAMS.map((p) => ({
    id: p.id,
    title: p.title,
    city: p.city,
    department: p.department,
    modality: p.modality,
    allyName: p.ally.name,
    fundingLabel: p.fundingLabel,
    matchScore:
      computeProgramMatch(
        {
          name: plan.name,
          sector: plan.sector,
          stage: plan.stage,
          department,
          problem: plan.problem,
          valueProposition: plan.valueProposition,
          initialInvestmentCop: plan.suggestedInvestmentCop,
        },
        p
      ) ?? 50,
  }))
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);

  return NextResponse.json({
    plan,
    recommendations,
    mode,
    remainingToday: rl.remaining,
  });
}
