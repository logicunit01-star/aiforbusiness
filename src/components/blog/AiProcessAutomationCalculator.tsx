'use client';

import React, { useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Cpu,
  DollarSign,
  Layers,
  RefreshCw,
  ArrowRight,
  Sparkles,
  Info,
  Clock,
  Gauge,
  Sliders,
} from 'lucide-react';

interface ScoreCriterion {
  id: string;
  name: string;
  lowLabel: string;
  highLabel: string;
  description: string;
  score: number;
}

export default function AiProcessAutomationCalculator() {
  const [activeTab, setActiveTab] = useState<'scorer' | 'roi'>('scorer');

  // Scorer State (Criteria from Section 1 of the guide)
  const [scores, setScores] = useState<Record<string, number>>({
    frequency: 5,
    time: 4,
    consistency: 4,
    impact: 4,
    data: 4,
    error: 3,
  });

  const criteriaList: ScoreCriterion[] = [
    {
      id: 'frequency',
      name: '1. Task Frequency',
      lowLabel: 'Happens occasionally (1)',
      highLabel: 'Multiple times daily (5)',
      description: 'How often does this workflow trigger across your organization?',
      score: scores.frequency,
    },
    {
      id: 'time',
      name: '2. Time Consumed',
      lowLabel: 'Takes little time (1)',
      highLabel: 'Consumes hours daily (5)',
      description: 'Total cumulative employee hours spent manually performing this task.',
      score: scores.time,
    },
    {
      id: 'consistency',
      name: '3. Process Consistency',
      lowLabel: 'Highly unpredictable (1)',
      highLabel: 'Repeatable pattern (5)',
      description: 'Does the workflow follow a recognizable input-to-output pattern?',
      score: scores.consistency,
    },
    {
      id: 'impact',
      name: '4. Business Impact',
      lowLabel: 'Minor inconvenience (1)',
      highLabel: 'Direct revenue/CSAT impact (5)',
      description: 'How significantly does slow execution or delays hurt the business?',
      score: scores.impact,
    },
    {
      id: 'data',
      name: '5. Data Availability',
      lowLabel: 'Difficult to access / paper (1)',
      highLabel: 'Accessible & digital APIs (5)',
      description: 'Is the necessary information in accessible databases, CRMs, or emails?',
      score: scores.data,
    },
    {
      id: 'error',
      name: '6. Error Impact',
      lowLabel: 'Mistakes are trivial (1)',
      highLabel: 'Errors create major damage (5)',
      description: 'Will eliminating human fatigue and data-entry mistakes save significant cost?',
      score: scores.error,
    },
  ];

  const handleScoreChange = (id: string, value: number) => {
    setScores((prev) => ({ ...prev, [id]: value }));
  };

  const handleResetScores = () => {
    setScores({
      frequency: 5,
      time: 4,
      consistency: 4,
      impact: 4,
      data: 4,
      error: 3,
    });
  };

  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);

  const getScoringVerdict = (score: number) => {
    if (score >= 24) {
      return {
        tier: 'High-Priority Automation Target',
        color: 'text-emerald-400',
        bgColor: 'bg-emerald-500/10',
        borderColor: 'border-emerald-500/30',
        badge: 'Top Opportunity',
        techRecommendation: 'Hybrid AI + Deterministic Rules',
        explanation:
          'This workflow is an ideal candidate for automation. High frequency and repeatable logic mean you will see fast ROI with minimal risk. Combine an AI interpretation step (extracting text/intent) with fixed webhook actions.',
      };
    }
    if (score >= 17) {
      return {
        tier: 'Moderate Viability (Process Clean-Up First)',
        color: 'text-amber-400',
        bgColor: 'bg-amber-500/10',
        borderColor: 'border-amber-500/30',
        badge: 'Standardize First',
        techRecommendation: 'No-Code Workflow with Supervised Review',
        explanation:
          'Viable, but you must simplify the workflow first. Remove unnecessary approvals and inconsistent spreadsheets before applying AI. Deploy in human-approved shadow mode.',
      };
    }
    return {
      tier: 'Low Priority / Potential Overkill',
      color: 'text-rose-400',
      bgColor: 'bg-rose-500/10',
      borderColor: 'border-rose-500/30',
      badge: 'Caution',
      techRecommendation: 'Traditional Checklist or Manual Handling',
      explanation:
        'The process is either too unpredictable, occurs too infrequently, or lacks accessible data. Automating now risks expensive maintenance with little measurable return.',
    };
  };

  const verdict = getScoringVerdict(totalScore);

  // ROI State (From Section 10 of the guide)
  const [monthlyVolume, setMonthlyVolume] = useState<number>(1000);
  const [manualMinutes, setManualMinutes] = useState<number>(6);
  const [hourlyWage, setHourlyWage] = useState<number>(25);
  const [automatedMinutes, setAutomatedMinutes] = useState<number>(2);
  const [toolCost, setToolCost] = useState<number>(300);

  // Calculations
  const manualHoursTotal = (monthlyVolume * manualMinutes) / 60;
  const automatedHoursTotal = (monthlyVolume * automatedMinutes) / 60;
  const hoursSavedMonthly = Math.max(0, manualHoursTotal - automatedHoursTotal);
  const laborCapacityValue = hoursSavedMonthly * hourlyWage;
  const netMonthlyValue = laborCapacityValue - toolCost;
  const estimatedRoiPercent =
    toolCost > 0 ? Math.round(((laborCapacityValue - toolCost) / toolCost) * 100) : 0;
  const annualSavings = Math.max(0, netMonthlyValue * 12);
  const manualCostPerTask = (manualMinutes / 60) * hourlyWage;
  const automatedCostPerTask = (automatedMinutes / 60) * hourlyWage + toolCost / Math.max(monthlyVolume, 1);

  return (
    <div className="w-full my-12 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-xl overflow-hidden text-slate-100">
      {/* Top Header */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/70">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Interactive Strategic Tool
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              AI Process Opportunity Scorer &amp; ROI Calculator
            </h3>
            <p className="text-sm sm:text-base text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Score whether your business workflow is ready for AI automation, determine the right technology architecture, and calculate projected net monthly ROI.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex bg-slate-950 p-1.5 rounded-xl border border-slate-700/70 shrink-0 self-start sm:self-center">
            <button
              onClick={() => setActiveTab('scorer')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'scorer'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Gauge className="w-4 h-4" />
              <span>Process Scorer</span>
            </button>
            <button
              onClick={() => setActiveTab('roi')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'roi'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <DollarSign className="w-4 h-4" />
              <span>ROI Simulator</span>
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: PROCESS OPPORTUNITY SCORER */}
      {activeTab === 'scorer' && (
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Controls (7 Cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Rate Your Candidate Business Process (1 to 5)
                </span>
                <button
                  onClick={handleResetScores}
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset Default</span>
                </button>
              </div>

              {criteriaList.map((crit) => (
                <div
                  key={crit.id}
                  className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60 hover:border-slate-600 transition-all"
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold text-white">{crit.name}</span>
                    <span className="font-mono text-sm font-bold text-cyan-400 bg-cyan-950/70 px-2 py-0.5 rounded border border-cyan-800/50">
                      Score: {crit.score} / 5
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mb-3">{crit.description}</p>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    value={crit.score}
                    onChange={(e) => handleScoreChange(crit.id, Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-700/80 rounded-lg"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>{crit.lowLabel}</span>
                    <span>{crit.highLabel}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Verdict Column (5 Cols) */}
            <div className="lg:col-span-5 bg-slate-950/70 border border-slate-800 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Automation Viability Score
                </span>

                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-5xl sm:text-6xl font-black text-white tracking-tight">
                    {totalScore}
                  </span>
                  <span className="text-slate-400 text-lg font-semibold">/ 30 pts</span>
                  <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded border ${verdict.color} ${verdict.bgColor} ${verdict.borderColor}`}>
                    {verdict.badge}
                  </span>
                </div>

                {/* Progress Meter */}
                <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden mb-6">
                  <div
                    className={`h-full transition-all duration-500 ${
                      totalScore >= 24
                        ? 'bg-gradient-to-r from-emerald-500 to-cyan-400'
                        : totalScore >= 17
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-400'
                        : 'bg-gradient-to-r from-rose-600 to-orange-500'
                    }`}
                    style={{ width: `${(totalScore / 30) * 100}%` }}
                  />
                </div>

                {/* Verdict Box */}
                <div className={`p-4 rounded-xl border ${verdict.bgColor} ${verdict.borderColor} mb-5`}>
                  <div className="flex items-center gap-2 mb-1.5">
                    <CheckCircle2 className={`w-5 h-5 ${verdict.color}`} />
                    <span className={`text-sm font-bold ${verdict.color}`}>
                      {verdict.tier}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    {verdict.explanation}
                  </p>
                  <div className="pt-2 border-t border-slate-700/50">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      Recommended Tech Architecture:
                    </span>
                    <span className="text-xs font-bold text-white mt-0.5 block">
                      ⚡ {verdict.techRecommendation}
                    </span>
                  </div>
                </div>

                {/* Quick Guidelines */}
                <div className="space-y-2 text-xs text-slate-300 bg-slate-900/90 p-3.5 rounded-xl border border-slate-800">
                  <div className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span><strong>Score 24-30:</strong> Highest priority. Build an MVP workflow this week.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span><strong>Score 17-23:</strong> Eliminate duplicate steps before adding AI.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span><strong>Score 6-16:</strong> Keep manual or use traditional fixed templates.</span>
                  </div>
                </div>
              </div>

              {/* Callout Footer */}
              <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Based on Section 1 Scoring Framework</span>
                <button
                  onClick={() => setActiveTab('roi')}
                  className="inline-flex items-center gap-1 font-bold text-cyan-400 hover:text-cyan-300"
                >
                  <span>Model Monthly ROI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ROI SIMULATOR */}
      {activeTab === 'roi' && (
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Sliders (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Slider 1: Monthly Process Volume */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Monthly Process / Inquiry Volume
                  </label>
                  <span className="text-sm font-mono font-bold text-cyan-400 bg-cyan-950/60 px-2.5 py-0.5 rounded-md border border-cyan-800/50">
                    {monthlyVolume.toLocaleString()} units / month
                  </span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={monthlyVolume}
                  onChange={(e) => setMonthlyVolume(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>100</span>
                  <span>1,000 (Typical SMB)</span>
                  <span>10,000 (Scale)</span>
                </div>
              </div>

              {/* Slider 2: Manual Minutes Per Task */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Current Manual Time per Task (Minutes)
                  </label>
                  <span className="text-sm font-mono font-bold text-cyan-400 bg-cyan-950/60 px-2.5 py-0.5 rounded-md border border-cyan-800/50">
                    {manualMinutes} minutes
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={manualMinutes}
                  onChange={(e) => setManualMinutes(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>1 min (Simple form)</span>
                  <span>6 mins (Standard lead/ticket)</span>
                  <span>30 mins (Invoice/Doc)</span>
                </div>
              </div>

              {/* Slider 3: Automated Review Time per Task */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Human Review Time With AI (Minutes)
                  </label>
                  <span className="text-sm font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-md border border-emerald-800/50">
                    {automatedMinutes} minutes
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.5"
                  value={automatedMinutes}
                  onChange={(e) => setAutomatedMinutes(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>0 min (100% autonomous)</span>
                  <span>2 mins (Supervised click-to-approve)</span>
                  <span>10 mins</span>
                </div>
              </div>

              {/* Slider 4: Hourly Wage */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Fully Loaded Employee Wage ($/hr)
                  </label>
                  <span className="text-sm font-mono font-bold text-cyan-400 bg-cyan-950/60 px-2.5 py-0.5 rounded-md border border-cyan-800/50">
                    ${hourlyWage} / hr
                  </span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="80"
                  step="1"
                  value={hourlyWage}
                  onChange={(e) => setHourlyWage(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>$15/hr (Support tier 1)</span>
                  <span>$25/hr (Ops coordinator)</span>
                  <span>$80/hr (Senior analyst)</span>
                </div>
              </div>

              {/* Slider 5: Tool & API Cost */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Monthly Software &amp; AI Usage Budget
                  </label>
                  <span className="text-sm font-mono font-bold text-amber-400 bg-amber-950/60 px-2.5 py-0.5 rounded-md border border-amber-800/50">
                    ${toolCost} / month
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1500"
                  step="25"
                  value={toolCost}
                  onChange={(e) => setToolCost(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>$50 (Zapier/Make tier)</span>
                  <span>$300 (Standard AI + n8n)</span>
                  <span>$1,500 (Enterprise APM)</span>
                </div>
              </div>
            </div>

            {/* Financial Verdict Column (5 Cols) */}
            <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Simulated Monthly ROI
                </span>

                {/* Net Monthly Value */}
                <div className="mb-6">
                  <div className="text-xs text-slate-400">Estimated Net Monthly Value:</div>
                  <div className="text-4xl sm:text-5xl font-black text-emerald-400 tracking-tight mt-1">
                    ${Math.max(0, Math.round(netMonthlyValue)).toLocaleString()}
                    <span className="text-sm font-normal text-slate-400">/mo</span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    Projected ROI Multiple:{' '}
                    <strong className="text-white">
                      {estimatedRoiPercent > 0 ? `${estimatedRoiPercent}%` : 'N/A'}
                    </strong>{' '}
                    ({Math.round(annualSavings).toLocaleString()} / year)
                  </div>
                </div>

                {/* Key Numbers Breakdown */}
                <div className="space-y-3 mb-6 bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Pre-Automation Time:</span>
                    <span className="font-mono text-slate-200">{manualHoursTotal.toFixed(1)} hrs/mo</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Post-Automation Time:</span>
                    <span className="font-mono text-slate-200">{automatedHoursTotal.toFixed(1)} hrs/mo</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-emerald-400 font-bold">Labor Hours Saved:</span>
                    <span className="font-mono font-bold text-emerald-400">
                      {hoursSavedMonthly.toFixed(1)} hrs/mo
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Labor Capacity Value:</span>
                    <span className="font-mono text-white">
                      ${Math.round(laborCapacityValue).toLocaleString()} /mo
                    </span>
                  </div>
                  <div className="flex justify-between pt-1 font-bold">
                    <span className="text-slate-400">Monthly Tool &amp; AI Cost:</span>
                    <span className="font-mono text-amber-400">-${toolCost} /mo</span>
                  </div>
                </div>

                {/* Unit Cost Comparison */}
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                    <div className="text-[10px] uppercase font-bold text-slate-400">Manual Cost / Unit</div>
                    <div className="text-base font-bold font-mono text-slate-200 mt-1">
                      ${manualCostPerTask.toFixed(2)}
                    </div>
                  </div>
                  <div className="bg-emerald-950/40 p-3 rounded-lg border border-emerald-800/40">
                    <div className="text-[10px] uppercase font-bold text-emerald-400">AI Cost / Unit</div>
                    <div className="text-base font-bold font-mono text-emerald-400 mt-1">
                      ${automatedCostPerTask.toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Note */}
              <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] text-slate-400 leading-relaxed">
                <Info className="w-3.5 h-3.5 inline mr-1 text-cyan-400" />
                Formula matches Section 10: ROI = (Capacity Value - Tool Cost) / Tool Cost &times; 100.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
