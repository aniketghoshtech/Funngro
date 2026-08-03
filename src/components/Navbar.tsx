import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageType, ThemeType } from '../types';
import { Sparkles, Sun, Moon, Menu, X, ArrowRight, Search, Calculator, ShieldCheck, TrendingUp, Zap } from 'lucide-react';

interface NavbarProps {
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
  theme: ThemeType;
  onToggleTheme: () => void;
  onOpenAiMatcher: () => void;
  onOpenCalculator: () => void;
  onOpenSeoDrawer: () => void;
  onOpenAuth: (role?: 'teen' | 'company') => void;
}

const LIVE_TICKER_ITEMS = [
  '⚡ Kabir V. (Delhi) earned ₹4,500 on Website Design project • 2m ago',
  '🔥 UrbanCraft hired 3 teen freelancers for App Testing • 5m ago',
  '⭐ Riya S. received a 5.0 rating from ZapPay • 12m ago',
  '💼 D2C Brand posted new ₹8,000 Social Media campaign • 18m ago',
  '🎉 Rohan K. completed 10th project on Funngro • 25m ago',
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onPageChange,
  theme,
  onToggleTheme,
  onOpenAiMatcher,
  onOpenCalculator,
  onOpenSeoDrawer,
  onOpenAuth,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % LIVE_TICKER_ITEMS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full transition-colors">
      {/* Top Live Ticker Banner */}
      <div className="bg-slate-950 text-emerald-400 py-1.5 px-4 text-[11px] font-mono border-b border-emerald-500/20 flex items-center justify-between overflow-hidden">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold shrink-0 text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              LIVE ACTIVITY
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={tickerIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-slate-300 truncate"
              >
                {LIVE_TICKER_ITEMS[tickerIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-slate-400 text-[10px]">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              100% RBI Escrow Compliant
            </span>
            <span>•</span>
            <span>Parent Approval Enabled</span>
          </div>
        </div>
      </div>

      {/* Main Glass Navbar */}
      <div className="backdrop-blur-xl bg-white/85 dark:bg-slate-900/85 border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <button
                onClick={() => onPageChange('teen')}
                className="flex items-center gap-2.5 group text-left focus:outline-none"
              >
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-emerald-400 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-emerald-400 font-black text-xl">
                    F
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5 font-sans">
                    funngro
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                    Teen Talent Platform
                  </span>
                </div>
              </button>

              {/* Main Navigation Tabs */}
              <nav className="hidden md:flex items-center p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/50">
                <button
                  onClick={() => onPageChange('teen')}
                  className={`relative px-4 py-2 text-sm font-extrabold rounded-xl transition-all ${
                    currentPage === 'teen'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {currentPage === 'teen' && (
                    <motion.div
                      layoutId="activeNavBg"
                      className="absolute inset-0 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200/50 dark:border-slate-800"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">Teen Page</span>
                </button>

                <button
                  onClick={() => onPageChange('about')}
                  className={`relative px-4 py-2 text-sm font-extrabold rounded-xl transition-all ${
                    currentPage === 'about'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {currentPage === 'about' && (
                    <motion.div
                      layoutId="activeNavBg"
                      className="absolute inset-0 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200/50 dark:border-slate-800"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">About Funngro</span>
                </button>
              </nav>
            </div>

            {/* Right Action Tools & Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              {/* AI Skill Matcher Pill */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenAiMatcher}
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all shadow-sm"
                title="Match your skills with AI"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-500 animate-bounce" />
                AI Skill Matcher
              </motion.button>

              {/* Calculator Button */}
              <button
                onClick={onOpenCalculator}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                title="Calculate potential earnings"
              >
                <Calculator className="w-3.5 h-3.5 text-slate-500" />
                Earnings Calc
              </button>

              {/* SEO Inspector Button */}
              <button
                onClick={onOpenSeoDrawer}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                title="Inspect SEO & Schema.org Metadata"
              >
                <Search className="w-3.5 h-3.5 text-slate-500" />
                SEO Inspector
              </button>

              {/* Theme Toggle */}
              <button
                onClick={onToggleTheme}
                className="p-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
              </button>

              {/* Primary CTA */}
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onOpenAuth('teen')}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-black rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/25 transition-all"
              >
                Start Earning
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Mobile Menu Toggle button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={onToggleTheme}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-400"
              >
                {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-amber-400" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-6 space-y-3"
            >
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                <button
                  onClick={() => {
                    onPageChange('teen');
                    setMobileMenuOpen(false);
                  }}
                  className={`py-2 text-center text-sm font-bold rounded-lg ${
                    currentPage === 'teen'
                      ? 'bg-emerald-600 text-white shadow'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Teen Page
                </button>
                <button
                  onClick={() => {
                    onPageChange('about');
                    setMobileMenuOpen(false);
                  }}
                  className={`py-2 text-center text-sm font-bold rounded-lg ${
                    currentPage === 'about'
                      ? 'bg-emerald-600 text-white shadow'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  About Funngro
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2 pt-2">
                <button
                  onClick={() => {
                    onOpenAiMatcher();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                >
                  <Sparkles className="w-4 h-4" />
                  AI Skill Matcher
                </button>

                <button
                  onClick={() => {
                    onOpenCalculator();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                >
                  <Calculator className="w-4 h-4" />
                  Earnings Calculator
                </button>

                <button
                  onClick={() => {
                    onOpenSeoDrawer();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                >
                  <Search className="w-4 h-4" />
                  SEO & Schema Inspector
                </button>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
                <button
                  onClick={() => {
                    onOpenAuth('teen');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 text-center text-sm font-black rounded-xl bg-emerald-600 text-white shadow-lg"
                >
                  Start Earning as a Teen
                </button>
                <button
                  onClick={() => {
                    onOpenAuth('company');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 text-center text-sm font-bold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                >
                  Hire Teen Talent (Companies)
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

