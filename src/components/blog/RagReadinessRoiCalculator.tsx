'use client';

import React, { useState } from 'react';
import {
  Database,
  Calculator,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  DollarSign,
  Layers,
  RefreshCw,
  ArrowRight,
  Sparkles,
  Info,
  Clock,
  Sliders,
  AlertTriangle,
  Search,
} from 'lucide-react';

type KnowledgeFreshness = 'static' | 'dynamic' | 'realtime';
type DocumentType = 'clean_text' | 'mixed_pdfs' | 'exact_codes';
type QueryComplexity = 'single' | 'multi_doc';
type SecurityTier = 'public' | 'internal_rbac';
type StyleRequirement = 'standard' | 'custom_format';

export default function RagReadinessRoiCalculator() {
  const [activeTab, setActiveTab] = useState<'selector' | 'roi'>('selector');

  // Architecture Selector State
  const [freshness, setFreshness] = useState<KnowledgeFreshness>('dynamic');
  const [docType, setDocType] = useState<DocumentType>('mixed_pdfs');
  const [queryComplexity, setQueryComplexity] = useState<QueryComplexity>('single');
  const [securityTier, setSecurityTier] = useState<SecurityTier>('internal_rbac');
  const [styleReq, setStyleReq] = useState<StyleRequirement>('standard');

  // ROI & Cost Estimator State
  const [monthlyQuestions, setMonthlyQuestions] = useState<number>(2500);
  const [manualMinutes, setManualMinutes] = useState<number>(8);
  const [deflectionPercent, setDeflectionPercent] = useState<number>(55);
  const [hourlyCost, setHourlyCost] = useState<number>(28);
  const [kbScale, setKbScale] = useState<'starter' | 'growth' | 'enterprise'>('growth');

  const handleResetSelector = () => {
    setFreshness('dynamic');
    setDocType('mixed_pdfs');
    setQueryComplexity('single');
    setSecurityTier('internal_rbac');
    setStyleReq('standard');
  };

  // Compute Architecture Recommendation
  const getArchitectureRecommendation = () => {
    const isAgentic = queryComplexity === 'multi_doc' || freshness === 'realtime';
    const needsFineTuning = styleReq === 'custom_format';
    const needsHybridSearch = docType === 'exact_codes' || docType === 'mixed_pdfs';
    const needsPreRetrievalAcl = securityTier === 'internal_rbac';

    let headline = 'Standard Hybrid RAG';
    let badge = 'Recommended Production Setup';
    let colorClass = 'text-emerald-400';

    if (isAgentic && needsFineTuning) {
      headline = 'Agentic RAG + Fine-Tuning';
      badge = 'Advanced Hybrid Architecture';
      colorClass = 'text-purple-400';
    } else if (isAgentic) {
      headline = 'Agentic RAG + Live Tool Calls';
      badge = 'Multi-Step Retrieval';
      colorClass = 'text-cyan-400';
    } else if (needsFineTuning) {
      headline = 'RAG + Fine-Tuned Tone/Format';
      badge = 'Knowledge + Behavior Hybrid';
      colorClass = 'text-indigo-400';
    }

    const searchMethod = needsHybridSearch
      ? 'Hybrid Search (Vector + Keyword BM25) to catch both semantic meaning and exact SKUs/policy IDs'
      : 'Semantic Vector Search with heading-aware document chunking';

    const ingestionStrategy =
      docType === 'mixed_pdfs'
        ? 'OCR + Layout-Aware PDF & Table Extraction before chunking'
        : docType === 'exact_codes'
          ? 'Structured row/field indexing + exact identifier metadata tags'
          : 'Markdown/HTML heading-boundary chunking with overlap';

    const dataFreshnessNote =
      freshness === 'realtime'
        ? 'Pair RAG document search with live SQL/REST API queries for stock, pricing, and account state.'
        : freshness === 'dynamic'
          ? 'Use automated document sync webhooks so updated policies re-index without retraining.'
          : 'Periodic batch re-indexing keeps setup and hosting overhead minimal.';

    const securityControl = needsPreRetrievalAcl
      ? 'Mandatory: Enforce user permissions & department ACL filters BEFORE vector retrieval, plus prompt-injection rules.'
      : 'Standard: Restrict system strictly to public docs and configure clear "not found" fallback answers.';

    return {
      headline,
      badge,
      colorClass,
      searchMethod,
      ingestionStrategy,
      dataFreshnessNote,
      securityControl,
    };
  };

  const rec = getArchitectureRecommendation();

  // Compute Cost & ROI Metrics
  const infraMonthlyMap = {
    starter: { label: 'Starter (< 500 docs)', baseInfra: 45, perQueryCost: 0.004 },
    growth: { label: 'Growth (500–5,000 docs)', baseInfra: 140, perQueryCost: 0.006 },
    enterprise: { label: 'Enterprise (5,000+ docs + RBAC)', baseInfra: 420, perQueryCost: 0.01 },
  };

  const selectedScale = infraMonthlyMap[kbScale];
  const estimatedMonthlyInfraCost = Math.round(
    selectedScale.baseInfra + monthlyQuestions * selectedScale.perQueryCost
  );

  const baselineHours = (monthlyQuestions * manualMinutes) / 60;
  const hoursSavedMonthly = baselineHours * (deflectionPercent / 100);
  const grossMonthlyValue = hoursSavedMonthly * hourlyCost;
  const netMonthlySavings = grossMonthlyValue - estimatedMonthlyInfraCost;
  const annualNetSavings = netMonthlySavings * 12;
  const roiPercent =
    estimatedMonthlyInfraCost > 0
      ? Math.round(((grossMonthlyValue - estimatedMonthlyInfraCost) / estimatedMonthlyInfraCost) * 100)
      : 0;
  const manualCostPerQuery = (manualMinutes / 60) * hourlyCost;
  const ragCostPerQuery = monthlyQuestions > 0 ? estimatedMonthlyInfraCost / monthlyQuestions : 0;

  return (
    <div className="my-12 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden text-white">
      {/* Tool Header */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/80">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1.5">
              <Database className="w-4 h-4" />
              Interactive RAG Planning Tool
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              RAG Architecture Selector &amp; Business ROI Calculator
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Configure your data sources and security needs to find the ideal RAG stack, then estimate monthly support &amp; search savings.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('selector')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'selector'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              1. Stack Selector
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('roi')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'roi'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              2. RAG Cost &amp; ROI
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: ARCHITECTURE SELECTOR */}
      {activeTab === 'selector' && (
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Controls (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-blue-400" />
                  Describe Your Business Knowledge Requirements
                </span>
                <button
                  type="button"
                  onClick={handleResetSelector}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              {/* Q1: Data Freshness */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2.5">
                  1. How Often Does Your Knowledge Change?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'static', label: 'Mostly Static', sub: 'Updates quarterly' },
                    { id: 'dynamic', label: 'Updates Weekly', sub: 'Policies, FAQs, docs' },
                    { id: 'realtime', label: 'Live / Real-Time', sub: 'Stock, prices, orders' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFreshness(opt.id as KnowledgeFreshness)}
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        freshness === opt.id
                          ? 'bg-blue-600/20 border-blue-500 text-white'
                          : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      <div className="text-xs font-bold">{opt.label}</div>
                      <div className="text-[11px] opacity-80">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Q2: Document Format */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2.5">
                  2. What Do Your Source Documents Contain?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'clean_text', label: 'Clean Help Docs', sub: 'Articles & Markdown' },
                    { id: 'mixed_pdfs', label: 'PDFs & Tables', sub: 'Manuals & spreadsheets' },
                    { id: 'exact_codes', label: 'Exact SKUs / IDs', sub: 'Part numbers & codes' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDocType(opt.id as DocumentType)}
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        docType === opt.id
                          ? 'bg-blue-600/20 border-blue-500 text-white'
                          : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      <div className="text-xs font-bold">{opt.label}</div>
                      <div className="text-[11px] opacity-80">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Q3 & Q4 Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2.5">
                    3. Question Complexity
                  </label>
                  <div className="space-y-2">
                    {[
                      { id: 'single', label: 'Direct Policy / FAQ Lookups' },
                      { id: 'multi_doc', label: 'Multi-Doc Comparisons' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setQueryComplexity(opt.id as QueryComplexity)}
                        className={`w-full px-3 py-2 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                          queryComplexity === opt.id
                            ? 'bg-cyan-600/20 border-cyan-500 text-white'
                            : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:border-slate-600'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2.5">
                    4. Data Sensitivity &amp; Access
                  </label>
                  <div className="space-y-2">
                    {[
                      { id: 'public', label: 'Public Docs / Help Center' },
                      { id: 'internal_rbac', label: 'Restricted HR / Finance / CRM' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSecurityTier(opt.id as SecurityTier)}
                        className={`w-full px-3 py-2 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                          securityTier === opt.id
                            ? 'bg-cyan-600/20 border-cyan-500 text-white'
                            : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:border-slate-600'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Q5: Style */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2.5">
                  5. Does the Model Need Custom Tone or Specialized Output Format?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { id: 'standard', label: 'Standard Helpful Answers (Prompting is enough)' },
                    { id: 'custom_format', label: 'Strict Brand Style / Domain Classification' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStyleReq(opt.id as StyleRequirement)}
                      className={`p-2.5 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                        styleReq === opt.id
                          ? 'bg-purple-600/20 border-purple-500 text-white'
                          : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Blueprint Output (5 cols) */}
            <div className="lg:col-span-5 bg-slate-950/90 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300 mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  {rec.badge}
                </div>

                <h4 className={`text-2xl font-black tracking-tight mb-4 ${rec.colorClass}`}>
                  {rec.headline}
                </h4>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="font-bold text-blue-400 uppercase text-[10px] tracking-wider mb-1 flex items-center gap-1.5">
                      <Search className="w-3.5 h-3.5" />
                      Retrieval Strategy
                    </div>
                    <p className="text-slate-300 leading-relaxed">{rec.searchMethod}</p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="font-bold text-cyan-400 uppercase text-[10px] tracking-wider mb-1 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5" />
                      Document Processing
                    </div>
                    <p className="text-slate-300 leading-relaxed">{rec.ingestionStrategy}</p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="font-bold text-emerald-400 uppercase text-[10px] tracking-wider mb-1 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      Sync &amp; Live Data
                    </div>
                    <p className="text-slate-300 leading-relaxed">{rec.dataFreshnessNote}</p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-amber-950/30 border border-amber-700/40">
                    <div className="font-bold text-amber-400 uppercase text-[10px] tracking-wider mb-1 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Security &amp; Guardrails
                    </div>
                    <p className="text-slate-200 leading-relaxed">{rec.securityControl}</p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('roi')}
                className="w-full mt-6 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Estimate Monthly RAG Cost &amp; ROI</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COST & ROI ESTIMATOR */}
      {activeTab === 'roi' && (
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Sliders (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* KB Scale Selector */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2.5">
                  Knowledge Base Scale &amp; Infrastructure Tier
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(['starter', 'growth', 'enterprise'] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setKbScale(tier)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        kbScale === tier
                          ? 'bg-emerald-600/20 border-emerald-500 text-white'
                          : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="text-xs font-bold capitalize">{tier}</div>
                      <div className="text-[11px] opacity-80 mt-0.5">
                        {infraMonthlyMap[tier].label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 1: Monthly Questions */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Monthly Support &amp; Internal Search Questions
                  </label>
                  <span className="text-sm font-mono font-bold text-blue-400 bg-blue-950/60 px-2.5 py-0.5 rounded-md border border-blue-800/50">
                    {monthlyQuestions.toLocaleString()} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min="250"
                  max="15000"
                  step="250"
                  value={monthlyQuestions}
                  onChange={(e) => setMonthlyQuestions(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>250 queries</span>
                  <span>2,500 queries</span>
                  <span>15,000 queries</span>
                </div>
              </div>

              {/* Slider 2: Manual Lookup Time */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Avg. Manual Search / Answer Time
                  </label>
                  <span className="text-sm font-mono font-bold text-cyan-400 bg-cyan-950/60 px-2.5 py-0.5 rounded-md border border-cyan-800/50">
                    {manualMinutes} mins
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="20"
                  step="1"
                  value={manualMinutes}
                  onChange={(e) => setManualMinutes(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>2 mins (Quick lookup)</span>
                  <span>8 mins (Multi-doc hunt)</span>
                  <span>20 mins (Complex support)</span>
                </div>
              </div>

              {/* Slider 3: Deflection / Speedup */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Time Saved / Query Deflection With RAG
                  </label>
                  <span className="text-sm font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-md border border-emerald-800/50">
                    {deflectionPercent}%
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="80"
                  step="5"
                  value={deflectionPercent}
                  onChange={(e) => setDeflectionPercent(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>20% (Conservative)</span>
                  <span>55% (Typical grounded KB)</span>
                  <span>80% (Mature self-service)</span>
                </div>
              </div>

              {/* Slider 4: Hourly Labor Cost */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Blended Staff Hourly Cost ($/hr)
                  </label>
                  <span className="text-sm font-mono font-bold text-amber-400 bg-amber-950/60 px-2.5 py-0.5 rounded-md border border-amber-800/50">
                    ${hourlyCost} / hr
                  </span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="85"
                  step="1"
                  value={hourlyCost}
                  onChange={(e) => setHourlyCost(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>$15/hr (Support tier 1)</span>
                  <span>$28/hr (Ops / Sales team)</span>
                  <span>$85/hr (Legal / Engineering)</span>
                </div>
              </div>
            </div>

            {/* Right Output Card (5 cols) */}
            <div className="lg:col-span-5 bg-slate-950/85 border border-slate-800 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Estimated RAG Economics
                </span>

                <div className="mb-6">
                  <div className="text-xs text-slate-400">Net Monthly Capacity Value:</div>
                  <div className="text-4xl sm:text-5xl font-black text-emerald-400 tracking-tight mt-1">
                    ${Math.max(0, Math.round(netMonthlySavings)).toLocaleString()}
                    <span className="text-sm font-normal text-slate-400">/mo</span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1.5">
                    Projected Annual Net Savings:{' '}
                    <strong className="text-white">
                      ${Math.max(0, Math.round(annualNetSavings)).toLocaleString()} / yr
                    </strong>{' '}
                    ({roiPercent > 0 ? `${roiPercent}% ROI` : 'Review scope'})
                  </div>
                </div>

                <div className="space-y-3 mb-6 bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Baseline Manual Search Time:</span>
                    <span className="font-mono text-slate-200">{baselineHours.toFixed(0)} hrs/mo</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-emerald-400 font-bold">Employee Hours Reclaimed:</span>
                    <span className="font-mono font-bold text-emerald-400">
                      {hoursSavedMonthly.toFixed(1)} hrs/mo
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Gross Labor Value Saved:</span>
                    <span className="font-mono text-white">
                      ${Math.round(grossMonthlyValue).toLocaleString()} /mo
                    </span>
                  </div>
                  <div className="flex justify-between pt-1 font-bold">
                    <span className="text-slate-400">Est. Vector DB + LLM + Embedding Cost:</span>
                    <span className="font-mono text-amber-400">-${estimatedMonthlyInfraCost} /mo</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                    <div className="text-[10px] uppercase font-bold text-slate-400">Manual Cost / Query</div>
                    <div className="text-base font-bold font-mono text-slate-200 mt-1">
                      ${manualCostPerQuery.toFixed(2)}
                    </div>
                  </div>
                  <div className="bg-emerald-950/40 p-3 rounded-lg border border-emerald-800/40">
                    <div className="text-[10px] uppercase font-bold text-emerald-400">RAG Cost / Query</div>
                    <div className="text-base font-bold font-mono text-emerald-400 mt-1">
                      ${ragCostPerQuery.toFixed(3)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] text-slate-400 leading-relaxed">
                <Info className="w-3.5 h-3.5 inline mr-1 text-cyan-400" />
                Illustrative operating estimate excluding one-time engineering setup. Cache frequent FAQs and chunk cleanly to minimize token spend.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
