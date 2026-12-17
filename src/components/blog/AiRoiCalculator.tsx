'use client';

import React, { useState } from 'react';
import {
  Calculator,
  TrendingUp,
  DollarSign,
  Clock,
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  ArrowRight,
  Sliders,
  Info,
  Scale,
  CheckCircle2,
} from 'lucide-react';

export default function AiRoiCalculator() {
  const [activeTab, setActiveTab] = useState<'roi' | 'capacity'>('roi');

  // Tab 1: Full Financial AI ROI & Payback Calculator
  const [initialInvestment, setInitialInvestment] = useState<number>(6000);
  const [monthlyAiCost, setMonthlyAiCost] = useState<number>(500);
  const [monthlyCostSavings, setMonthlyCostSavings] = useState<number>(700);
  const [monthlyGrossProfit, setMonthlyGrossProfit] = useState<number>(500);
  const [horizonMonths, setHorizonMonths] = useState<number>(12);

  // Tab 2: Released Capacity vs. Realized Savings Simulator (Section 8)
  const [monthlyTasks, setMonthlyTasks] = useState<number>(2000);
  const [beforeMinutes, setBeforeMinutes] = useState<number>(8);
  const [afterMinutes, setAfterMinutes] = useState<number>(5);
  const [hourlyRate, setHourlyRate] = useState<number>(18);
  const [capacityOpCost, setCapacityOpCost] = useState<number>(500);
  const [realizationPct, setRealizationPct] = useState<number>(40);

  const handleResetRoi = () => {
    setInitialInvestment(6000);
    setMonthlyAiCost(500);
    setMonthlyCostSavings(700);
    setMonthlyGrossProfit(500);
    setHorizonMonths(12);
  };

  // Financial ROI Calculations
  const totalMonthlyBenefits = monthlyCostSavings + monthlyGrossProfit;
  const netMonthlyCashBenefit = totalMonthlyBenefits - monthlyAiCost;
  const operatingRoiPct =
    monthlyAiCost > 0
      ? Math.round(((totalMonthlyBenefits - monthlyAiCost) / monthlyAiCost) * 100)
      : 0;

  const totalHorizonBenefits = totalMonthlyBenefits * horizonMonths;
  const totalHorizonCosts = initialInvestment + monthlyAiCost * horizonMonths;
  const netHorizonProfit = totalHorizonBenefits - totalHorizonCosts;
  const fullInvestmentRoiPct =
    totalHorizonCosts > 0
      ? Math.round(((totalHorizonBenefits - totalHorizonCosts) / totalHorizonCosts) * 100)
      : 0;

  const paybackMonths =
    netMonthlyCashBenefit > 0 ? initialInvestment / netMonthlyCashBenefit : null;

  const getDecisionSignal = () => {
    if (netMonthlyCashBenefit <= 0) {
      return {
        label: 'Negative Cash Return — Improve or Redesign',
        badge: 'Stop / Optimize',
        color: 'text-red-400',
        bg: 'bg-red-950/30',
        border: 'border-red-500/40',
        icon: AlertTriangle,
        advice:
          'Monthly operating costs exceed attributable financial benefits. Cut model/review overhead, fix adoption blockers, or evaluate simpler deterministic rules.',
      };
    }
    if (paybackMonths !== null && paybackMonths <= 6 && fullInvestmentRoiPct >= 50) {
      return {
        label: 'Strong ROI — Ready to Scale',
        badge: 'Scale Candidate',
        color: 'text-emerald-400',
        bg: 'bg-emerald-950/30',
        border: 'border-emerald-500/40',
        icon: CheckCircle2,
        advice:
          'Benefits comfortably cover both ongoing TCO and upfront investment within 6 months. Verify quality/CSAT metrics before expanding volume.',
      };
    }
    return {
      label: 'Positive Trajectory — Monitor & Refine',
      badge: 'Validate Attribution',
      color: 'text-cyan-400',
      bg: 'bg-cyan-950/30',
      border: 'border-cyan-500/40',
      icon: ShieldCheck,
      advice:
        'Positive net return over the full horizon. Continue tracking quality, error rework, and control-group attribution before expanding.',
    };
  };

  const signal = getDecisionSignal();
  const SignalIcon = signal.icon;

  // Tab 2: Capacity vs Realized Cash Math
  const beforeHours = (monthlyTasks * beforeMinutes) / 60;
  const afterHours = (monthlyTasks * afterMinutes) / 60;
  const hoursReleased = Math.max(0, beforeHours - afterHours);
  const illustrativeCapacityValue = hoursReleased * hourlyRate;
  const capacityMinusCost = illustrativeCapacityValue - capacityOpCost;
  const realizedCashSavings = illustrativeCapacityValue * (realizationPct / 100);
  const netRealizedImpact = realizedCashSavings - capacityOpCost;

  return (
    <div className="my-12 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden text-white">
      {/* Header */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/80">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1.5">
              <Calculator className="w-4 h-4" />
              Interactive Financial Framework
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              AI ROI, TCO &amp; Payback Period Calculator
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Model your full investment vs. attributable financial returns—and separate released employee capacity from verified cash savings.
            </p>
          </div>

          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('roi')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'roi'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              1. ROI &amp; Payback
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('capacity')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'capacity'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              2. Capacity vs. Cash
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: FULL ROI & PAYBACK */}
      {activeTab === 'roi' && (
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Inputs (7 Cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-emerald-400" />
                  Enter Complete Costs &amp; Attributable Benefits
                </span>
                <button
                  type="button"
                  onClick={handleResetRoi}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  Reset Example
                </button>
              </div>

              {/* Horizon selector */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                  Measurement Horizon
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[3, 6, 12, 24].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setHorizonMonths(m)}
                      className={`py-2 px-3 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                        horizonMonths === m
                          ? 'bg-emerald-600/20 border-emerald-500 text-white'
                          : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {m} Months
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 1: One-Time Build Cost */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    One-Time Implementation Cost (Build, Data, Training)
                  </label>
                  <span className="text-sm font-mono font-bold text-blue-400 bg-blue-950/60 px-2.5 py-0.5 rounded-md border border-blue-800/50">
                    ${initialInvestment.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50000"
                  step="500"
                  value={initialInvestment}
                  onChange={(e) => setInitialInvestment(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
              </div>

              {/* Slider 2: Monthly AI Operating Cost */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Monthly Operating Cost (API, Hosting, Review, Maint.)
                  </label>
                  <span className="text-sm font-mono font-bold text-amber-400 bg-amber-950/60 px-2.5 py-0.5 rounded-md border border-amber-800/50">
                    ${monthlyAiCost.toLocaleString()} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="5000"
                  step="50"
                  value={monthlyAiCost}
                  onChange={(e) => setMonthlyAiCost(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
              </div>

              {/* Slider 3: Monthly Direct Cost Savings */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Verified Monthly Cost Savings (Outsourced / Reduced Spend)
                  </label>
                  <span className="text-sm font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-md border border-emerald-800/50">
                    ${monthlyCostSavings.toLocaleString()} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="100"
                  value={monthlyCostSavings}
                  onChange={(e) => setMonthlyCostSavings(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
              </div>

              {/* Slider 4: Attributable Gross Profit */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Incremental Monthly Gross Profit (Conversion / Retention)
                  </label>
                  <span className="text-sm font-mono font-bold text-cyan-400 bg-cyan-950/60 px-2.5 py-0.5 rounded-md border border-cyan-800/50">
                    ${monthlyGrossProfit.toLocaleString()} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="100"
                  value={monthlyGrossProfit}
                  onChange={(e) => setMonthlyGrossProfit(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
              </div>
            </div>

            {/* Output Card (5 Cols) */}
            <div className="lg:col-span-5 bg-slate-950/90 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {horizonMonths}-Month Financial Verdict
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${signal.bg} ${signal.border} ${signal.color}`}
                  >
                    {signal.badge}
                  </span>
                </div>

                {/* Big ROI Number */}
                <div className="mb-5">
                  <div className="text-xs text-slate-400">
                    Full Investment ROI ({horizonMonths} months):
                  </div>
                  <div className={`text-4xl sm:text-5xl font-black tracking-tight mt-1 ${signal.color}`}>
                    {fullInvestmentRoiPct}%
                  </div>
                  <div className="text-xs text-slate-300 mt-1.5">
                    Monthly Operating ROI (excluding upfront build):{' '}
                    <strong className="text-white">{operatingRoiPct}%</strong>
                  </div>
                </div>

                {/* Financial Breakdown Table */}
                <div className="space-y-2.5 mb-5 bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Total Attributable Benefits:</span>
                    <span className="font-mono text-emerald-400 font-bold">
                      ${totalHorizonBenefits.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Complete TCO (Build + Ops):</span>
                    <span className="font-mono text-amber-400 font-bold">
                      -${totalHorizonCosts.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-300 font-bold">Net {horizonMonths}-Mo Financial Value:</span>
                    <span
                      className={`font-mono font-bold ${
                        netHorizonProfit >= 0 ? 'text-emerald-400' : 'text-red-400'
                      }`}
                    >
                      {netHorizonProfit >= 0 ? '+' : ''}${netHorizonProfit.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-slate-300 font-bold">Estimated Payback Period:</span>
                    <span className="font-mono font-bold text-cyan-400">
                      {paybackMonths !== null ? `${paybackMonths.toFixed(1)} months` : 'Not Recoverable'}
                    </span>
                  </div>
                </div>

                {/* Decision Signal */}
                <div className={`p-3.5 rounded-lg border ${signal.bg} ${signal.border} text-xs`}>
                  <div className={`font-bold flex items-center gap-1.5 mb-1 ${signal.color}`}>
                    <SignalIcon className="w-4 h-4 shrink-0" />
                    {signal.label}
                  </div>
                  <p className="text-slate-300 leading-relaxed">{signal.advice}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('capacity')}
                className="w-full mt-5 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Model Released Employee Capacity vs. Cash</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: RELEASED CAPACITY VS REALIZED CASH */}
      {activeTab === 'capacity' && (
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Inputs (7 Cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="border-b border-slate-800 pb-3">
                <span className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400" />
                  Customer Support Baseline Example (Section 8)
                </span>
                <p className="text-xs text-slate-400 mt-1">
                  Saving 100 employee hours does not automatically reduce payroll by 100 hours. Adjust the realization percentage to model cash impact honestly.
                </p>
              </div>

              {/* Monthly Tasks */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-300">Monthly Inquiries / Tasks</span>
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

              {/* Before vs After Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span className="text-slate-300">Before AI (Mins/Task)</span>
                    <span className="text-slate-200 font-mono">{beforeMinutes}m</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="30"
                    step="1"
                    value={beforeMinutes}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setBeforeMinutes(val);
                      if (afterMinutes > val) setAfterMinutes(val);
                    }}
                    className="w-full accent-slate-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span className="text-slate-300">After AI (Mins/Task)</span>
                    <span className="text-emerald-400 font-mono">{afterMinutes}m</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={beforeMinutes}
                    step="0.5"
                    value={afterMinutes}
                    onChange={(e) => setAfterMinutes(Number(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                </div>
              </div>

              {/* Wage & Operating Cost */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span className="text-slate-300">Loaded Hourly Rate ($/hr)</span>
                    <span className="text-cyan-400 font-mono">${hourlyRate}/hr</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="75"
                    step="1"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span className="text-slate-300">Monthly AI Cost ($/mo)</span>
                    <span className="text-amber-400 font-mono">${capacityOpCost}/mo</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="3000"
                    step="50"
                    value={capacityOpCost}
                    onChange={(e) => setCapacityOpCost(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                </div>
              </div>

              {/* Capacity Realization Slider */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/70">
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Realized Financial Conversion Rate
                  </label>
                  <span className="text-sm font-mono font-bold text-amber-300">
                    {realizationPct}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={realizationPct}
                  onChange={(e) => setRealizationPct(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-900 rounded-lg"
                />
                <p className="text-[11px] text-slate-400 mt-2">
                  What share of freed hours actually reduces overtime/outsourcing, avoids hiring, or generates verified new profit? (0% = purely free time; 100% = full contractor reduction).
                </p>
              </div>
            </div>

            {/* Right Comparison Cards (5 Cols) */}
            <div className="lg:col-span-5 bg-slate-950/90 border border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
                  Executive &amp; CFO Reporting Comparison
                </span>

                {/* Card A: Released Capacity */}
                <div className="p-4 rounded-xl bg-slate-900 border border-cyan-500/30 mb-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 mb-1">
                    1. Operational Capacity Released (Not Cash Profit)
                  </div>
                  <div className="text-2xl font-black text-white">
                    {hoursReleased.toFixed(1)} hrs / mo{' '}
                    <span className="text-sm font-normal text-slate-400">
                      (${Math.round(illustrativeCapacityValue).toLocaleString()} capacity value)
                    </span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    Capacity value minus ${capacityOpCost} AI cost:{' '}
                    <strong className="text-cyan-300">
                      ${Math.round(capacityMinusCost).toLocaleString()}/mo
                    </strong>
                  </div>
                </div>

                {/* Card B: Realized Financial ROI */}
                <div
                  className={`p-4 rounded-xl border ${
                    netRealizedImpact >= 0
                      ? 'bg-emerald-950/30 border-emerald-500/40'
                      : 'bg-red-950/30 border-red-500/40'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1">
                    2. Net Realized Financial Value (At {realizationPct}% Conversion)
                  </div>
                  <div
                    className={`text-3xl font-black ${
                      netRealizedImpact >= 0 ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {netRealizedImpact >= 0 ? '+' : ''}$
                    {Math.round(netRealizedImpact).toLocaleString()}
                    <span className="text-xs font-normal text-slate-400"> / mo realized</span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1.5">
                    Realized gross gain (${Math.round(realizedCashSavings).toLocaleString()}) minus AI operating cost (${capacityOpCost}).
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 leading-relaxed flex items-start gap-2 pt-3 border-t border-slate-800">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Report released capacity separately unless payroll, contractor spend, or incremental profit proves the financial benefit was actually captured.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
