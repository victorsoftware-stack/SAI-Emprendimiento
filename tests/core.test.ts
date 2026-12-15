import test from "node:test";
import assert from "node:assert/strict";
import {
  analyzeVentureIdeaLocally,
  calculateFinancialViability,
  calculateVentureCompleteness,
  computeProgramMatch,
} from "../src/lib/match.ts";
import { checkRateLimit, sanitizeHttpUrl } from "../src/lib/security.ts";
import {
  FORMALIZATION_STEPS,
  formatCop,
  FUNDING_RANGES,
  POPULAR_VENTURE_IDEAS,
} from "../src/lib/colombia.ts";
import { INITIAL_PROGRAMS } from "../src/lib/programs.ts";

test("computeProgramMatch returns null when venture is missing or unnamed", () => {
  const score = computeProgramMatch(null, {
    title: "Fondo Emprender SENA",
    sector: "Tecnología, Software y Servicios",
    stage: "Escalamiento / Capital semilla",
    modality: "Híbrido",
    department: "Bogotá D.C.",
  });
  assert.equal(score, null);
});

test("computeProgramMatch scores high for virtual/same-department, sector, and stage alignment", () => {
  const score = computeProgramMatch(
    {
      name: "Lab Alimentos Bogotá",
      sector: "Alimentos y Gastronomía Local",
      stage: "Validación / Prototipo",
      department: "Antioquia",
      problem: "Snacks saludables para jóvenes",
      initialInvestmentCop: 500000,
    },
    {
      title: "Impulso Alimentos Antioquia",
      description: "Snacks saludables y gastronomía local",
      sector: "Alimentos y Gastronomía Local",
      stage: "Validación / Prototipo",
      modality: "Virtual Nacional",
      department: "Antioquia",
      fundingMaxCop: 5000000,
      noInitialCapitalRequired: true,
    }
  );
  assert.ok(score !== null && score >= 90);
});

test("calculateFinancialViability computes break-even units, margin, and payback accurately", () => {
  const res = calculateFinancialViability({
    initialInvestment: 600000,
    monthlyFixedCosts: 200000,
    unitVariableCost: 3000,
    unitPrice: 7000,
    monthlyTargetUnits: 100,
  });
  assert.equal(res.unitMargin, 4000);
  assert.equal(res.breakEvenUnitsMonthly, 50);
  assert.equal(res.breakEvenRevenueMonthly, 350000);
  assert.equal(res.monthlyRevenue, 700000);
  assert.equal(res.monthlyNetProfit, 200000);
  assert.equal(res.paybackMonths, 3);
  assert.equal(res.healthStatus, "VIABLE");
  assert.equal(res.scenarios.length, 3);
});

test("calculateFinancialViability marks LOSS when unit price is below unit cost", () => {
  const res = calculateFinancialViability({
    initialInvestment: 500000,
    monthlyFixedCosts: 100000,
    unitVariableCost: 8000,
    unitPrice: 6000,
    monthlyTargetUnits: 50,
  });
  assert.equal(res.unitMargin, -2000);
  assert.equal(res.breakEvenUnitsMonthly, null);
  assert.equal(res.healthStatus, "LOSS");
});

test("calculateVentureCompleteness returns 0 for empty and 100 for complete venture", () => {
  assert.equal(calculateVentureCompleteness(null), 0);
  const full = calculateVentureCompleteness({
    name: "Mi Negocio",
    tagline: "Entrega rápida",
    sector: "Alimentos y Gastronomía Local",
    department: "Bogotá D.C.",
    city: "Bogotá",
    problem: "Falta de opciones saludables y económicas en el barrio.",
    customerSegment: "Estudiantes universitarios",
    valueProposition: "Snacks frescos entregados en menos de 40 minutos.",
    solution: "Cocina bajo pedido por WhatsApp",
    channels: "WhatsApp e Instagram",
    revenueStreams: "Venta por unidad y combos",
    costStructure: "Insumos y empaques",
    keyMetrics: "Recompra semanal",
    unitPrice: 7500,
    unitVariableCost: 3500,
  });
  assert.equal(full, 100);
});

test("analyzeVentureIdeaLocally classifies sector and generates Colombian week-one steps", () => {
  const plan = analyzeVentureIdeaLocally(
    "Quiero vender postres saludables y café por WhatsApp en Medellín",
    "Antioquia",
    "Medellín"
  );
  assert.equal(plan.sector, "Alimentos y Gastronomía Local");
  assert.ok(plan.suggestedUnitPriceCop > plan.suggestedUnitCostCop);
  assert.equal(plan.firstWeekSteps.length, 3);
  assert.ok(plan.problem.includes("Medellín"));
});

test("Colombia catalogs and INITIAL_PROGRAMS cover zero-capital and seed-capital options", () => {
  assert.ok(POPULAR_VENTURE_IDEAS.length >= 8);
  assert.equal(FUNDING_RANGES.length, 4);
  assert.ok(FORMALIZATION_STEPS.length >= 5);
  assert.ok(formatCop(1423500).includes("1.423.500"));
  assert.ok(INITIAL_PROGRAMS.some((p) => p.noInitialCapitalRequired));
  assert.ok(INITIAL_PROGRAMS.some((p) => (p.fundingMaxCop ?? 0) >= 30000000));
});

test("checkRateLimit and sanitizeHttpUrl protect boundaries", () => {
  const key = `test-emp-${Date.now()}`;
  assert.equal(checkRateLimit(key, 2, 10_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 10_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 10_000).allowed, false);

  assert.equal(sanitizeHttpUrl("https://fundacionsai.org/"), "https://fundacionsai.org/");
  assert.equal(sanitizeHttpUrl("javascript:alert(1)"), "");
  assert.equal(sanitizeHttpUrl("data:text/html,hi"), "");
});
