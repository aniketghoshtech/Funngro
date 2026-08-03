import React, { useState } from 'react';
import { Calculator, Sparkles, ArrowRight, TrendingUp, Clock, DollarSign, Award } from 'lucide-react';

interface EarningsCalculatorProps {
  onStartEarning: () => void;
}

export const EarningsCalculator: React.FC<EarningsCalculatorProps> = ({ onStartEarning }) => {
  const [selectedCategory, setSelectedCategory] = useState<
    'Website Design' | 'Graphic Design' | 'Social Media' | 'AI Content' | 'App Testing' | 'Video Editing'
  >('Website Design');

  const [hoursPerWeek, setHoursPerWeek] = useState<number>(8);

  const categoryRates: Record<string, { hourly: number; avgProjectPayout: number; avgHoursPerProject: number }> = {
    'Website Design': { hourly: 550, avgProjectPayout: 6500, avgHoursPerProject: 12 },
    'Graphic Design': { hourly: 400, avgProjectPayout: 4000, avgHoursPerProject: 10 },
    'Social Media': { hourly: 450, avgProjectPayout: 5500, avgHoursPerProject: 12 },
    'AI Content': { hourly: 420, avgProjectPayout: 4500, avgHoursPerProject: 10 },
    'App Testing': { hourly: 350, avgProjectPayout: 3000, avgHoursPerProject: 8 },
    'Video Editing': { hourly: 500, avgProjectPayout: 5000, avgHoursPerProject: 10 },
  };

  const currentRate = categoryRates[selectedCategory] || categoryRates['Website Design'];

  const monthlyHours = hoursPerWeek * 4;
  const monthlyEarnings = monthlyHours * currentRate.hourly;
  const estimatedProjects = Math.max(1, Math.round(monthlyHours / currentRate.avgHoursPerProject));

  return (
    <div id="calculator-section" className="w-full my-12 scroll-mt-24">
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-8 md:p-12 border border-slate-800 shadow-2xl">
        {/* Soft Background Accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider">
              <Calculator className="w-3.5 h-3.5" />
              Interactive Earning Potential Calculator
            </div>
            <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight">
              See How Much You Can Earn While Studying
            </h3>
            <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
              Select your skill set and available study breaks to calculate your estimated monthly income on Funngro.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
            {/* Controls Side */}
            <div className="lg:col-span-7 space-y-6">
              {/* Category Selector */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                  Select Your Primary Skill:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {(
                    [
                      'Website Design',
                      'Graphic Design',
                      'Social Media',
                      'AI Content',
                      'App Testing',
                      'Video Editing',
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`p-3 text-xs font-semibold rounded-xl border text-left transition-all ${
                        selectedCategory === cat
                          ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-600/30'
                          : 'bg-slate-800/60 text-slate-300 border-slate-700 hover:bg-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hours Slider */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Weekly Hours Available:
                  </label>
                  <span className="text-sm font-bold text-emerald-400 font-mono bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                    {hoursPerWeek} Hours / Week
                  </span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="20"
                  step="2"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>4 hrs (Light)</span>
                  <span>10 hrs (Balanced)</span>
                  <span>20 hrs (Max Gigs)</span>
                </div>
              </div>
            </div>

            {/* Result Card Side */}
            <div className="lg:col-span-5">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800/90 to-slate-900 border border-emerald-500/30 shadow-xl space-y-6">
                <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-700/60 pb-3">
                  <span>Estimated Monthly Income</span>
                  <span className="text-emerald-400 font-mono">100% Payout to You</span>
                </div>

                <div className="space-y-1">
                  <div className="text-4xl md:text-5xl font-black text-emerald-400 font-mono tracking-tight">
                    ₹{monthlyEarnings.toLocaleString('en-IN')}
                    <span className="text-sm font-normal text-slate-400 font-sans ml-1">/ mo</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Based on ~₹{currentRate.hourly}/hr for {selectedCategory} projects
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700/60 text-center">
                    <div className="text-xl font-bold text-white font-mono">{estimatedProjects}</div>
                    <div className="text-[11px] text-slate-400">Est. Gigs / Month</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700/60 text-center">
                    <div className="text-xl font-bold text-white font-mono">{monthlyHours}h</div>
                    <div className="text-[11px] text-slate-400">Total Hours / Month</div>
                  </div>
                </div>

                <button
                  onClick={onStartEarning}
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 group"
                >
                  Start Earning in {selectedCategory}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
