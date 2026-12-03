'use client';

import React, { useState } from 'react';
import {
  Cpu,
  Calculator,
  Sliders,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Layers,
  Workflow,
  Bot,
  Info,
  Sparkles,
} from 'lucide-react';

type RulePredictability = 'fixed' | 'mixed' | 'adaptive';
type InputFormat = 'structured' | 'unstructured' | 'multisystem';
type ActionAutonomy = 'sequential' | 'ai_step' | 'dynamic_tools';
type RiskLevel = 'low' | 'moderate' | 'high';
type ExceptionVolume = 'rare' | 'occasional' | 'frequent';

export default function AutomationArchitectureCalculator() {
  const [activeTab, setActiveTab] = useState<'selector' | 'tco'>('selector');

  // Selector State
  const [predictability, setPredictability] = useState<RulePredictability>('mixed');
  const [inputFormat, setInputFormat] = useState<InputFormat>('unstructured');
  const [autonomy, setAutonomy] = useState<ActionAutonomy>('ai_step');
  const [risk, setRisk] = useState<RiskLevel>('moderate');
  const [exceptions, setExceptions] = useState<ExceptionVolume>('occasional');

  // TCO Simulator State
  const [monthlyTasks, setMonthlyTasks] = useState<number>(1800);
  const [manualMinutes, setManualMinutes] = useState<number>(7);
  const [hourlyRate, setHourlyRate] = useState<number>(30);
  const [unstructuredShare, setUnstructuredShare] = useState<number>(45);
  const [multiSystemComplexity, setMultiSystemComplexity] = useState<'low' | 'medium' | 'high'>('medium');

  const handleReset = () => {
    setPredictability('mixed');
    setInputFormat('unstructured');
    setAutonomy('ai_step');
    setRisk('moderate');
    setExceptions('occasional');
  };

  // Compute Selector Recommendation
  const getRecommendation = () => {
    const needsAgent =
      autonomy === 'dynamic_tools' ||
      predictability === 'adaptive' ||
      (inputFormat === 'multisystem' && exceptions === 'frequent');

    const needsAiAutomation =
      !needsAgent &&
      (predictability === 'mixed' ||
        inputFormat !== 'structured' ||
        autonomy === 'ai_step' ||
        exceptions !== 'rare');

    let approach = 'Traditional Software / Fixed Rules';
    let badge = 'Deterministic & Lowest Cost';
    let color = 'text-blue-400';
    let border = 'border-blue-500/40';
    let summary =
      'Your process has predictable inputs and fixed business logic. Deterministic code or conventional workflow rules will deliver 100% accuracy without LLM token costs.';

    if (needsAgent) {
      approach = 'Scoped AI Agent + Software Guardrails';
      badge = 'Adaptive Goal-Driven Architecture';
      color = 'text-purple-400';
      border = 'border-purple-500/40';
      summary =
        'Your task spans multiple systems with unpredictable discovery paths. Use an AI agent with scoped read/write tools and strict rule validation—never unrestricted access.';
    } else if (needsAiAutomation) {
      approach = 'AI Automation (Hybrid Workflow)';
      badge = 'Optimal Balance of Cost & Flexibility';
      color = 'text-cyan-400';
      border = 'border-cyan-500/40';
      summary =
        'Keep the overall sequence deterministic, and insert targeted AI steps only for unstructured text/PDF interpretation, routing, or draft generation.';
    }

    const oversightRule =
      risk === 'high'
        ? 'Mandatory: Require human authorization before committing financial transfers, refunds above limit, or contractual changes, plus full audit logging.'
        : risk === 'moderate'
          ? 'Recommended: Add schema validation, confidence thresholds, and clear ticket escalation when inputs are ambiguous.'
          : 'Standard: Periodic spot checks and error logging are sufficient for low-risk internal drafts.';

    const pitfallWarning =
      !needsAgent && !needsAiAutomation
        ? 'Avoid Overkill: Adding an LLM or AI agent to a predictable trigger-action task raises costs and introduces unnecessary failure modes.'
        : needsAgent
          ? 'Governance Check: Enforce least-privilege API keys, execution step limits, and deterministic software for all math/tax calculations.'
          : 'Validation Check: Validate AI JSON outputs with deterministic rules before writing anything into your CRM or ERP.';

    return { approach, badge, color, border, summary, oversightRule, pitfallWarning };
  };

  const rec = getRecommendation();

  // TCO Comparison Calculations across the 3 architectures
  const baselineMonthlyHours = (monthlyTasks * manualMinutes) / 60;
  const baselineLaborCost = baselineMonthlyHours * hourlyRate;

  const complexityMultiplier =
    multiSystemComplexity === 'low' ? 1 : multiSystemComplexity === 'medium' ? 1.6 : 2.5;

  // 1. Traditional Software / Rules
  const tradCoverageRate = Math.max(0.2, (100 - unstructuredShare) / 100);
  const tradMonthlyOpCost = Math.round(45 * complexityMultiplier);
  const tradHoursSaved = baselineMonthlyHours * tradCoverageRate * 0.9;
  const tradNetMonthlyValue = Math.round(tradHoursSaved * hourlyRate - tradMonthlyOpCost);

  // 2. AI Automation (Workflow + AI Steps)
  const aiAutoCoverage = Math.min(0.88, 0.55 + (unstructuredShare / 100) * 0.35);
  const aiAutoTokenCost = monthlyTasks * 0.008 * complexityMultiplier;
  const aiAutoMonthlyOpCost = Math.round(95 * complexityMultiplier + aiAutoTokenCost);
  const aiAutoHoursSaved = baselineMonthlyHours * aiAutoCoverage;
  const aiAutoNetMonthlyValue = Math.round(aiAutoHoursSaved * hourlyRate - aiAutoMonthlyOpCost);

  // 3. AI Agent (Multi-step reasoning & monitoring overhead)
  const agentCoverage =
    multiSystemComplexity === 'high' || unstructuredShare >= 50 ? 0.85 : 0.78;
  const agentTokenCost = monthlyTasks * 0.045 * complexityMultiplier;
  const agentMonthlyOpCost = Math.round(280 * complexityMultiplier + agentTokenCost);
  const agentHoursSaved = baselineMonthlyHours * agentCoverage;
  const agentNetMonthlyValue = Math.round(agentHoursSaved * hourlyRate - agentMonthlyOpCost);

  const recommendedWinner =
    unstructuredShare <= 20 && multiSystemComplexity === 'low'
      ? 'traditional'
      : multiSystemComplexity === 'high' && unstructuredShare >= 65
        ? 'agent'
        : 'ai_automation';

  return (
    <div className="my-12 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden text-white">
      {/* Header */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/80">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1.5">
              <Cpu className="w-4 h-4" />
              Interactive Technology Decision Tool
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Automation Selector &amp; 3-Way Cost Comparison
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Answer 5 process questions to see whether Traditional Software, AI Automation, or an AI Agent fits best—then simulate monthly TCO.
            </p>
          </div>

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
              <Sliders className="w-3.5 h-3.5" />
              1. Tech Fit Selector
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tco')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'tco'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              2. 3-Way Cost &amp; ROI
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: DECISION FRAMEWORK SELECTOR */}
      {activeTab === 'selector' && (
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Questions (7 Cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-cyan-400" />
                  5-Question Process Assessment
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              {/* Q1 */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                  1. Does the Process Follow Fixed Rules?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'fixed', label: 'Yes — Fixed Rules', sub: 'Same steps & math' },
                    { id: 'mixed', label: 'Mostly Fixed', sub: 'A few judgment steps' },
                    { id: 'adaptive', label: 'No — Dynamic', sub: 'Varies every case' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPredictability(opt.id as RulePredictability)}
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        predictability === opt.id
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

              {/* Q2 */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                  2. What Inputs Enter the Workflow?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'structured', label: 'Structured Fields', sub: 'Forms, SKUs, numbers' },
                    { id: 'unstructured', label: 'Emails & PDFs', sub: 'Text, invoices, tickets' },
                    { id: 'multisystem', label: 'Multi-Source Context', sub: 'Docs + APIs + logs' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setInputFormat(opt.id as InputFormat)}
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        inputFormat === opt.id
                          ? 'bg-cyan-600/20 border-cyan-500 text-white'
                          : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      <div className="text-xs font-bold">{opt.label}</div>
                      <div className="text-[11px] opacity-80">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Q3 */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                  3. Does It Need to Choose Its Own Next Action?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'sequential', label: 'Fixed Sequence', sub: 'A → B → C always' },
                    { id: 'ai_step', label: 'Classify & Route', sub: 'AI tags, rules route' },
                    { id: 'dynamic_tools', label: 'Dynamic Tool Choice', sub: 'Plans & picks APIs' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAutonomy(opt.id as ActionAutonomy)}
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        autonomy === opt.id
                          ? 'bg-purple-600/20 border-purple-500 text-white'
                          : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      <div className="text-xs font-bold">{opt.label}</div>
                      <div className="text-[11px] opacity-80">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Q4 & Q5 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                    4. Mistake Impact Risk
                  </label>
                  <div className="space-y-1.5">
                    {[
                      { id: 'low', label: 'Low (Internal drafts / summaries)' },
                      { id: 'moderate', label: 'Moderate (Ticket routing / CRM)' },
                      { id: 'high', label: 'High (Payments / contracts)' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setRisk(opt.id as RiskLevel)}
                        className={`w-full px-3 py-2 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                          risk === opt.id
                            ? 'bg-amber-600/20 border-amber-500 text-white'
                            : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:border-slate-600'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                    5. Exception Frequency
                  </label>
                  <div className="space-y-1.5">
                    {[
                      { id: 'rare', label: 'Rare (Standardized inputs)' },
                      { id: 'occasional', label: 'Occasional (Known variants)' },
                      { id: 'frequent', label: 'Frequent (Unpredictable cases)' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setExceptions(opt.id as ExceptionVolume)}
                        className={`w-full px-3 py-2 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                          exceptions === opt.id
                            ? 'bg-emerald-600/20 border-emerald-500 text-white'
                            : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:border-slate-600'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendation Output (5 Cols) */}
            <div className={`lg:col-span-5 bg-slate-950/90 border ${rec.border} rounded-xl p-6 flex flex-col justify-between`}>
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300 mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  {rec.badge}
                </div>

                <h4 className={`text-2xl font-black tracking-tight mb-3 ${rec.color}`}>
                  {rec.approach}
                </h4>

                <p className="text-xs text-slate-300 leading-relaxed mb-5">
                  {rec.summary}
                </p>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="font-bold text-amber-400 uppercase text-[10px] tracking-wider mb-1 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Governance &amp; Oversight Gate
                    </div>
                    <p className="text-slate-300 leading-relaxed">{rec.oversightRule}</p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="font-bold text-emerald-400 uppercase text-[10px] tracking-wider mb-1 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Key Risk Guardrail
                    </div>
                    <p className="text-slate-300 leading-relaxed">{rec.pitfallWarning}</p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('tco')}
                className="w-full mt-6 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Compare Monthly Cost Across All 3 Approaches</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 3-WAY COST & ROI SIMULATOR */}
      {activeTab === 'tco' && (
        <div className="p-6 sm:p-8 space-y-8">
          {/* Top Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-slate-950/60 p-5 rounded-xl border border-slate-800">
            <div>
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-slate-300">Monthly Volume</span>
                <span className="text-blue-400 font-mono">{monthlyTasks.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="200"
                max="10000"
                step="200"
                value={monthlyTasks}
                onChange={(e) => setMonthlyTasks(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-slate-300">Manual Mins / Task</span>
                <span className="text-cyan-400 font-mono">{manualMinutes}m</span>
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
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-slate-300">Staff Rate ($/hr)</span>
                <span className="text-emerald-400 font-mono">${hourlyRate}/hr</span>
              </div>
              <input
                type="range"
                min="15"
                max="80"
                step="1"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-slate-300">Unstructured Inputs</span>
                <span className="text-purple-400 font-mono">{unstructuredShare}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={unstructuredShare}
                onChange={(e) => setUnstructuredShare(Number(e.target.value))}
                className="w-full accent-purple-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
            </div>
          </div>

          {/* System Complexity Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-800/40 px-5 py-3.5 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-300">
              <strong className="text-white">Current Manual Labor Baseline:</strong>{' '}
              {baselineMonthlyHours.toFixed(0)} hrs/mo (${Math.round(baselineLaborCost).toLocaleString()}/mo)
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400">System Scope:</span>
              {(['low', 'medium', 'high'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setMultiSystemComplexity(tier)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold capitalize cursor-pointer border ${
                    multiSystemComplexity === tier
                      ? 'bg-cyan-600/20 border-cyan-500 text-white'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Way Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Traditional Software */}
            <div
              className={`rounded-xl p-5 border flex flex-col justify-between ${
                recommendedWinner === 'traditional'
                  ? 'bg-blue-950/30 border-blue-500'
                  : 'bg-slate-950/80 border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="w-4 h-4" />
                    Traditional Rules
                  </span>
                  {recommendedWinner === 'traditional' && (
                    <span className="text-[10px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded-full">
                      BEST VALUE
                    </span>
                  )}
                </div>
                <div className="text-3xl font-black text-white">
                  ${Math.max(0, tradNetMonthlyValue).toLocaleString()}
                  <span className="text-xs font-normal text-slate-400"> /mo net</span>
                </div>
                <div className="mt-4 space-y-2 text-xs text-slate-300 border-t border-slate-800 pt-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Automated Coverage:</span>
                    <span className="font-mono">{Math.round(tradCoverageRate * 90)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Est. Operating Cost:</span>
                    <span className="font-mono text-amber-400">${tradMonthlyOpCost}/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Hours Reclaimed:</span>
                    <span className="font-mono text-emerald-400">{tradHoursSaved.toFixed(0)} hrs</span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[11px] text-slate-400 leading-relaxed">
                Fastest &amp; cheapest when inputs are structured, but misses unstructured emails and PDFs.
              </p>
            </div>

            {/* AI Automation */}
            <div
              className={`rounded-xl p-5 border flex flex-col justify-between ${
                recommendedWinner === 'ai_automation'
                  ? 'bg-cyan-950/30 border-cyan-500'
                  : 'bg-slate-950/80 border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Workflow className="w-4 h-4" />
                    AI Automation
                  </span>
                  {recommendedWinner === 'ai_automation' && (
                    <span className="text-[10px] font-bold bg-cyan-600 text-white px-2 py-0.5 rounded-full">
                      SWEET SPOT
                    </span>
                  )}
                </div>
                <div className="text-3xl font-black text-emerald-400">
                  ${Math.max(0, aiAutoNetMonthlyValue).toLocaleString()}
                  <span className="text-xs font-normal text-slate-400"> /mo net</span>
                </div>
                <div className="mt-4 space-y-2 text-xs text-slate-300 border-t border-slate-800 pt-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Automated Coverage:</span>
                    <span className="font-mono">{Math.round(aiAutoCoverage * 100)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Est. AI + Middleware:</span>
                    <span className="font-mono text-amber-400">${aiAutoMonthlyOpCost}/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Hours Reclaimed:</span>
                    <span className="font-mono text-emerald-400">{aiAutoHoursSaved.toFixed(0)} hrs</span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[11px] text-slate-400 leading-relaxed">
                Uses AI only where text interpretation is needed, keeping orchestration &amp; costs predictable.
              </p>
            </div>

            {/* AI Agent */}
            <div
              className={`rounded-xl p-5 border flex flex-col justify-between ${
                recommendedWinner === 'agent'
                  ? 'bg-purple-950/30 border-purple-500'
                  : 'bg-slate-950/80 border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Bot className="w-4 h-4" />
                    AI Agent
                  </span>
                  {recommendedWinner === 'agent' && (
                    <span className="text-[10px] font-bold bg-purple-600 text-white px-2 py-0.5 rounded-full">
                      COMPLEX FIT
                    </span>
                  )}
                </div>
                <div className="text-3xl font-black text-white">
                  ${Math.max(0, agentNetMonthlyValue).toLocaleString()}
                  <span className="text-xs font-normal text-slate-400"> /mo net</span>
                </div>
                <div className="mt-4 space-y-2 text-xs text-slate-300 border-t border-slate-800 pt-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Automated Coverage:</span>
                    <span className="font-mono">{Math.round(agentCoverage * 100)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Est. Agent + Eval Cost:</span>
                    <span className="font-mono text-amber-400">${agentMonthlyOpCost}/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Hours Reclaimed:</span>
                    <span className="font-mono text-emerald-400">{agentHoursSaved.toFixed(0)} hrs</span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[11px] text-slate-400 leading-relaxed">
                Higher token, tool evaluation, and monitoring overhead—worth it only for adaptive multi-step workflows.
              </p>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 leading-relaxed flex items-start gap-2 pt-2 border-t border-slate-800">
            <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>
              Illustrative operating estimates (excluding initial engineering setup). Notice how AI Automation often beats an autonomous AI Agent on net ROI unless dynamic multi-step planning is strictly required.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
