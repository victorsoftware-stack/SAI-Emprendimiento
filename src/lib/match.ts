export type VentureForMatch = {
  name?: string | null;
  sector?: string | null;
  stage?: string | null;
  department?: string | null;
  problem?: string | null;
  valueProposition?: string | null;
  initialInvestmentCop?: number | null;
};

export type ProgramForMatch = {
  title: string;
  description?: string;
  sector: string;
  stage: string;
  modality: string;
  department: string;
  fundingMaxCop?: number | null;
  noInitialCapitalRequired?: boolean;
};

export function computeProgramMatch(
  venture: VentureForMatch | null | undefined,
  program: ProgramForMatch
): number | null {
  if (!venture || !venture.name?.trim()) return null;

  let score = 30; // Base score for an active venture profile

  // 1. Location / Virtual coverage (+25)
  if (
    program.modality === "Virtual Nacional" ||
    (venture.department && venture.department === program.department)
  ) {
    score += 25;
  }

  // 2. Sector & keyword overlap (+25)
  if (venture.sector && venture.sector === program.sector) {
    score += 20;
  }
  const tokens = `${venture.name || ""} ${venture.problem || ""} ${venture.valueProposition || ""}`
    .toLowerCase()
    .split(/[^a-záéíóúñ0-9]+/i)
    .filter((w) => w.length >= 4);
  if (tokens.length > 0) {
    const haystack = `${program.title} ${program.description || ""} ${program.sector}`.toLowerCase();
    const hits = tokens.filter((t) => haystack.includes(t));
    if (hits.length > 0) {
      score += Math.min(10, hits.length * 3);
    }
  }

  // 3. Stage alignment (+15)
  if (venture.stage && venture.stage === program.stage) {
    score += 15;
  } else if (
    venture.stage === "Idea inicial" &&
    (program.stage === "Validación / Prototipo" || program.noInitialCapitalRequired)
  ) {
    score += 10;
  }

  // 4. Capital compatibility (+5)
  if (
    program.noInitialCapitalRequired ||
    !venture.initialInvestmentCop ||
    (program.fundingMaxCop && program.fundingMaxCop >= venture.initialInvestmentCop * 0.5)
  ) {
    score += 5;
  }

  return Math.min(100, score);
}

export type FinancialInputs = {
  initialInvestment: number;
  monthlyFixedCosts: number;
  unitVariableCost: number;
  unitPrice: number;
  monthlyTargetUnits: number;
};

export type FinancialScenario = {
  label: string;
  units: number;
  revenueCop: number;
  netProfitCop: number;
};

export type FinancialViabilityResult = {
  unitMargin: number;
  marginPercent: number;
  breakEvenUnitsMonthly: number | null;
  breakEvenRevenueMonthly: number | null;
  investmentRecoveryUnits: number | null;
  monthlyRevenue: number;
  monthlyTotalCosts: number;
  monthlyNetProfit: number;
  paybackMonths: number | null;
  healthStatus: "VIABLE" | "TIGHT" | "LOSS";
  scenarios: FinancialScenario[];
};

export function calculateFinancialViability(
  inputs: FinancialInputs
): FinancialViabilityResult {
  const inv = Math.max(0, Number(inputs.initialInvestment) || 0);
  const fixed = Math.max(0, Number(inputs.monthlyFixedCosts) || 0);
  const unitCost = Math.max(0, Number(inputs.unitVariableCost) || 0);
  const price = Math.max(0, Number(inputs.unitPrice) || 0);
  const targetUnits = Math.max(0, Math.round(Number(inputs.monthlyTargetUnits) || 0));

  const unitMargin = price - unitCost;
  const marginPercent = price > 0 ? Math.round((unitMargin / price) * 100) : 0;

  const breakEvenUnitsMonthly =
    unitMargin > 0 ? Math.ceil(fixed / unitMargin) : null;
  const breakEvenRevenueMonthly =
    breakEvenUnitsMonthly !== null ? breakEvenUnitsMonthly * price : null;
  const investmentRecoveryUnits =
    unitMargin > 0 ? Math.ceil((inv + fixed) / unitMargin) : null;

  const monthlyRevenue = targetUnits * price;
  const monthlyTotalCosts = fixed + targetUnits * unitCost;
  const monthlyNetProfit = monthlyRevenue - monthlyTotalCosts;

  const paybackMonths =
    monthlyNetProfit > 0 && inv > 0
      ? Number((inv / monthlyNetProfit).toFixed(1))
      : monthlyNetProfit > 0 && inv === 0
      ? 0
      : null;

  let healthStatus: "VIABLE" | "TIGHT" | "LOSS" = "LOSS";
  if (unitMargin > 0 && monthlyNetProfit > 0) {
    healthStatus = marginPercent >= 30 ? "VIABLE" : "TIGHT";
  } else if (unitMargin > 0 && monthlyNetProfit === 0) {
    healthStatus = "TIGHT";
  }

  const buildScenario = (label: string, factor: number): FinancialScenario => {
    const units = Math.max(1, Math.round(targetUnits * factor));
    const revenueCop = units * price;
    const netProfitCop = revenueCop - (fixed + units * unitCost);
    return { label, units, revenueCop, netProfitCop };
  };

  return {
    unitMargin,
    marginPercent,
    breakEvenUnitsMonthly,
    breakEvenRevenueMonthly,
    investmentRecoveryUnits,
    monthlyRevenue,
    monthlyTotalCosts,
    monthlyNetProfit,
    paybackMonths,
    healthStatus,
    scenarios: [
      buildScenario("Conservador (60%)", 0.6),
      buildScenario("Realista (100%)", 1),
      buildScenario("Optimista (140%)", 1.4),
    ],
  };
}

export type VentureCanvasFields = {
  name?: string;
  tagline?: string;
  sector?: string;
  stage?: string;
  department?: string;
  city?: string;
  problem?: string;
  customerSegment?: string;
  valueProposition?: string;
  solution?: string;
  channels?: string;
  revenueStreams?: string;
  costStructure?: string;
  keyMetrics?: string;
  unfairAdvantage?: string;
  unitPrice?: number;
  unitVariableCost?: number;
};

export function calculateVentureCompleteness(v: VentureCanvasFields | null | undefined): number {
  if (!v) return 0;
  const checks = [
    Boolean(v.name?.trim()),
    Boolean(v.tagline?.trim()),
    Boolean(v.sector?.trim()),
    Boolean(v.city?.trim() && v.department?.trim()),
    Boolean(v.problem?.trim() && v.problem.trim().length >= 15),
    Boolean(v.customerSegment?.trim()),
    Boolean(v.valueProposition?.trim() && v.valueProposition.trim().length >= 15),
    Boolean(v.solution?.trim()),
    Boolean(v.channels?.trim()),
    Boolean(v.revenueStreams?.trim()),
    Boolean(v.costStructure?.trim()),
    Boolean(v.keyMetrics?.trim()),
    Boolean(v.unitPrice && v.unitPrice > 0 && (v.unitVariableCost ?? 0) >= 0),
  ];
  const passed = checks.filter(Boolean).length;
  return Math.round((passed / checks.length) * 100);
}

export type AiVenturePlan = {
  name: string;
  tagline: string;
  sector: string;
  stage: string;
  problem: string;
  customerSegment: string;
  valueProposition: string;
  solution: string;
  channels: string;
  revenueStreams: string;
  costStructure: string;
  keyMetrics: string;
  unfairAdvantage: string;
  suggestedInvestmentCop: number;
  suggestedUnitCostCop: number;
  suggestedUnitPriceCop: number;
  suggestedFixedMonthlyCop: number;
  suggestedMonthlyUnits: number;
  firstWeekSteps: string[];
};

export function analyzeVentureIdeaLocally(
  prompt: string,
  department = "Bogotá D.C.",
  city = "Bogotá"
): AiVenturePlan {
  const lower = prompt.toLowerCase();

  let sector = "Comercio Digital y E-commerce";
  let suggestedInvestmentCop = 450000;
  let suggestedUnitCostCop = 12000;
  let suggestedUnitPriceCop = 26000;
  let suggestedFixedMonthlyCop = 180000;
  let suggestedMonthlyUnits = 45;
  let defaultName = "Emprendimiento Impulso SAI";

  if (/(comida|almuerzo|postre|reposter|café|pan|snack|bebida|restaurante|dulce|gastron)/.test(lower)) {
    sector = "Alimentos y Gastronomía Local";
    defaultName = "Sabores Cercanos";
    suggestedInvestmentCop = 500000;
    suggestedUnitCostCop = 4800;
    suggestedUnitPriceCop = 11000;
    suggestedFixedMonthlyCop = 160000;
    suggestedMonthlyUnits = 90;
  } else if (/(software|web|app|ia|tecnolog|diseño|marketing|redes|community|soporte|agencia)/.test(lower)) {
    sector = "Tecnología, Software y Servicios";
    defaultName = "Soluciones Digitales Locales";
    suggestedInvestmentCop = 150000;
    suggestedUnitCostCop = 35000;
    suggestedUnitPriceCop = 180000;
    suggestedFixedMonthlyCop = 120000;
    suggestedMonthlyUnits = 12;
  } else if (/(recicl|verde|ecológ|ambiental|compost|agro|campo|cultivo|finca|orgánic)/.test(lower)) {
    sector = "Economía Verde y Reciclaje";
    defaultName = "EcoRaíz Colombia";
    suggestedInvestmentCop = 700000;
    suggestedUnitCostCop = 7500;
    suggestedUnitPriceCop = 18500;
    suggestedFixedMonthlyCop = 220000;
    suggestedMonthlyUnits = 60;
  } else if (/(ropa|moda|camiseta|zapato|artesan|accesorio|confecci|tejido)/.test(lower)) {
    sector = "Moda, Artesanías y Diseño";
    defaultName = "Taller Creativo Local";
    suggestedInvestmentCop = 600000;
    suggestedUnitCostCop = 18000;
    suggestedUnitPriceCop = 45000;
    suggestedFixedMonthlyCop = 180000;
    suggestedMonthlyUnits = 35;
  } else if (/(clase|tutor|curso|inglés|educa|taller|mentor|capacit)/.test(lower)) {
    sector = "Educación y Tutorías";
    defaultName = "Academia Paso a Paso";
    suggestedInvestmentCop = 100000;
    suggestedUnitCostCop = 5000;
    suggestedUnitPriceCop = 35000;
    suggestedFixedMonthlyCop = 90000;
    suggestedMonthlyUnits = 30;
  } else if (/(social|comun|barrio|joven|adulto|fundaci)/.test(lower)) {
    sector = "Impacto Social y Comunitario";
    defaultName = "Red Comunitaria Activa";
    suggestedInvestmentCop = 250000;
    suggestedUnitCostCop = 9000;
    suggestedUnitPriceCop = 22000;
    suggestedFixedMonthlyCop = 140000;
    suggestedMonthlyUnits = 50;
  }

  const cleanSnippet = prompt.trim().slice(0, 140);

  return {
    name: defaultName,
    tagline: `Solución práctica y accesible en ${city} (${sector})`,
    sector,
    stage: "Idea inicial",
    problem: `Personas y comercios en ${city} (${department}) buscan una opción confiable, rápida y a precio justo relacionada con: "${cleanSnippet}".`,
    customerSegment: `Jóvenes, familias y pequeños negocios en ${city} y municipios cercanos que compran por WhatsApp, recomendación directa e Instagram.`,
    valueProposition:
      "Atención cercana, entrega ágil, calidad constante y precios transparentes en pesos colombianos sin intermediarios costosos.",
    solution: `Oferta validada paso a paso empezando bajo pedido para evitar desperdicios, a partir de tu idea: ${cleanSnippet}`,
    channels: "WhatsApp Business (catálogo), Instagram/TikTok local, alianzas con tiendas o universidades del sector y voz a voz.",
    revenueStreams: "Venta directa por unidad o paquete recurrente semanal/mensual con pago por Nequi, Daviplata o efectivo.",
    costStructure: "Insumos por pedido, empaques, domicilio o transporte local, datos/publicidad orgánica y ahorro para formalización.",
    keyMetrics: "1) Clientes nuevos por semana, 2) Tasa de recompra en 30 días, 3) Margen neto después de envíos e insumos.",
    unfairAdvantage: "Cercanía real con la comunidad local, agilidad para personalizar pedidos y arranque liviano sin costos fijos de local.",
    suggestedInvestmentCop,
    suggestedUnitCostCop,
    suggestedUnitPriceCop,
    suggestedFixedMonthlyCop,
    suggestedMonthlyUnits,
    firstWeekSteps: [
      `Habla con 10 posibles clientes en ${city} y valida si pagarían ${suggestedUnitPriceCop.toLocaleString("es-CO")} COP antes de comprar inventario grande.`,
      "Arma un catálogo sencillo en WhatsApp Business con 3 opciones principales y publica tu primera oferta bajo pedido.",
      "Registra cada peso que entra y sale desde la venta #1 para confirmar tu margen real antes de formalizar RUT y Cámara de Comercio.",
    ],
  };
}
