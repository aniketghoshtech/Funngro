import React, { useState } from 'react';
import { PageType } from '../types';
import { Sparkles, ShieldCheck, Heart, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onPageChange: (page: PageType) => void;
  onOpenAuth: (role?: 'teen' | 'company') => void;
  onOpenSeoDrawer: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onPageChange, onOpenAuth, onOpenSeoDrawer }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 transition-colors pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 shadow-lg shadow-emerald-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-emerald-400 font-black text-lg">
                  F
                </div>
              </div>
              <span className="text-2xl font-black text-white tracking-tight">funngro</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Funngro connects talented teenagers across India with real company projects. Gain hands-on work experience, earn your first income, and build a standout portfolio before college.
            </p>

            <div className="flex items-center gap-2 pt-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-2 rounded-xl w-fit">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>100% Verified Companies & Escrow Safe Payouts</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Pages</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => onPageChange('teen')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-slate-400"
                >
                  Teen Page
                </button>
              </li>
              <li>
                <button
                  onClick={() => onPageChange('about')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-slate-400"
                >
                  About Funngro
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenAuth('teen')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-slate-400"
                >
                  Start Earning
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenAuth('company')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-slate-400"
                >
                  Hire Teen Talent
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenSeoDrawer}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-slate-400"
                >
                  SEO & Schema Inspector
                </button>
              </li>
            </ul>
          </div>

          {/* Project Categories */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Categories</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="hover:text-white transition-colors">Website Design</li>
              <li className="hover:text-white transition-colors">Graphic Design</li>
              <li className="hover:text-white transition-colors">Social Media Marketing</li>
              <li className="hover:text-white transition-colors">AI Content & Prompting</li>
              <li className="hover:text-white transition-colors">App Beta Testing</li>
              <li className="hover:text-white transition-colors">Video Editing & Reels</li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Stay Updated</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Get weekly project drops, teen freelancer guides, and earning tips directly in your inbox.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Subscribed! Check your inbox soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors pr-10"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg flex items-center justify-center transition-colors"
                    aria-label="Subscribe"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}

            <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Over 350,000+ teens active on Funngro</span>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Funngro Technologies India Pvt Ltd. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 transition-colors cursor-pointer">Parent Safety Guide</span>
            <span className="hover:text-slate-400 transition-colors cursor-pointer">Company GST Verification</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
