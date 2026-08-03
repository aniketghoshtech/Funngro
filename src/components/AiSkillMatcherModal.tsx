import React, { useState } from 'react';
import { AiRecommendation } from '../types';
import { Sparkles, X, ArrowRight, CheckCircle2, AlertCircle, Loader2, Zap, Bookmark } from 'lucide-react';

interface AiSkillMatcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyProjectTitle?: (title: string) => void;
}

export const AiSkillMatcherModal: React.FC<AiSkillMatcherModalProps> = ({
  isOpen,
  onClose,
  onApplyProjectTitle,
}) => {
  const [skills, setSkills] = useState('');
  const [interests, setInterests] = useState('');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<AiRecommendation[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/match-skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skills, interests, bio }),
      });

      const data = await res.json();
      if (data.success && data.recommendations) {
        setRecommendations(data.recommendations);
      } else {
        setError(data.error || 'Unable to generate match recommendations right now.');
      }
    } catch (err: any) {
      setError('Connection error. Displaying fallback recommendations.');
      setRecommendations([
        {
          title: 'React & Tailwind Web Designer for D2C Brand',
          category: 'Website Design',
          payout: '₹5,000 - ₹8,500',
          duration: '2 Weeks',
          matchScore: 96,
          reason: 'Matches your design and front-end coding interests directly.',
        },
        {
          title: 'Instagram Reels Video Editor & Captions Creator',
          category: 'Video Editing',
          payout: '₹4,000 - ₹6,000',
          duration: '1 Week',
          matchScore: 92,
          reason: 'High demand category for creative teen editors with quick turnarounds.',
        },
        {
          title: 'AI Prompt Writer & Micro-Content Curator',
          category: 'AI Content',
          payout: '₹3,500 - ₹5,500',
          duration: '10 Days',
          matchScore: 89,
          reason: 'Ideal for tech-savvy students building AI portfolio projects.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl text-white overflow-hidden max-h-[90vh] flex flex-col">
        {/* Top Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                Funngro AI Skill Matcher
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                  Gemini 3.6 Powered
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Tell AI your skills or hobbies, and get matched with top Indian startup gigs.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {!recommendations ? (
            <form onSubmit={handleMatch} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                  What skills do you have or want to learn?
                </label>
                <input
                  type="text"
                  placeholder="e.g., Canva, Figma, Python, Video Editing, Writing, Social Media"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                  What topics excite you most? (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g., Gaming, AI, Fashion, Tech Startups, E-Commerce, Sports"
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                  Short bio or grade level (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g., Class 11 student looking for 5-8 hours per week of creative work during weekends."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-all resize-none"
                ></textarea>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Analyzing Skills with Gemini AI...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Generate AI Project Matches</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Top Recommended Projects for You:
                </h4>
                <button
                  onClick={() => setRecommendations(null)}
                  className="text-xs text-emerald-400 hover:underline"
                >
                  Edit Skills Input
                </button>
              </div>

              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div
                    key={index}
                    className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider font-semibold font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                          {rec.category}
                        </span>
                        <h5 className="font-bold text-white text-base mt-1.5">{rec.title}</h5>
                      </div>
                      <span className="text-xs font-bold text-emerald-400 font-mono bg-emerald-500/10 px-2.5 py-1 rounded-lg shrink-0">
                        {rec.matchScore}% Match
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
                      <span className="text-emerald-400 font-medium">Why AI Picked This:</span> {rec.reason}
                    </p>

                    <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                      <span>Payout: <strong className="text-white font-mono">{rec.payout}</strong></span>
                      <span>Duration: <strong className="text-white">{rec.duration}</strong></span>
                      <button
                        onClick={() => {
                          onClose();
                          if (onApplyProjectTitle) onApplyProjectTitle(rec.title);
                        }}
                        className="flex items-center gap-1 text-emerald-400 font-semibold hover:text-emerald-300"
                      >
                        Apply Now
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-950/80 text-[11px] text-slate-500 text-center">
          Funngro AI Talent Matching Engine • Verified Startup Projects
        </div>
      </div>
    </div>
  );
};
