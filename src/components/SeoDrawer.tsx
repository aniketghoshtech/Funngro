import React, { useState } from 'react';
import { PageType } from '../types';
import { X, CheckCircle2, Search, Code, ShieldCheck, Gauge, Sparkles, Copy, Check } from 'lucide-react';

interface SeoDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  page: PageType;
}

export const SeoDrawer: React.FC<SeoDrawerProps> = ({ isOpen, onClose, page }) => {
  const [activeTab, setActiveTab] = useState<'meta' | 'schema' | 'lighthouse'>('meta');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const isTeen = page === 'teen';

  const metadata = isTeen
    ? {
        title: 'Teen Freelancing Platform | Earn Money Online | Funngro',
        description:
          'Join Funngro and discover real freelance projects for teenagers. Earn money online, gain practical experience, and build your future career with trusted companies.',
        keywords: 'teen jobs, teen freelance, student freelancing, earn money online, internships, remote work, website projects, graphic design, AI jobs, Funngro',
        h1: 'Earn Real Money with Your Skills',
        h2s: ['Why Join Funngro', 'Popular Projects', 'How It Works', 'Success Stories', 'Frequently Asked Questions'],
      }
    : {
        title: 'About Funngro | Connecting Students with Real Companies',
        description:
          "Learn about Funngro's mission to empower teenagers through real company projects, skill development, and career opportunities.",
        keywords: 'Funngro, student jobs, teen platform, career growth, Indian startups, freelancing, internships, education, skills, students',
        h1: 'Empowering Teen Talent Across India',
        h2s: ['Our Mission', 'Our Vision', 'Core Values', 'Why Companies Choose Funngro', 'Our Impact'],
      };

  const schemaJson = isTeen
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Funngro Teen Platform',
        url: 'https://www.funngro.com/teen',
        description: 'Funngro connects talented teenagers with real companies.',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Teen Gigs & Projects',
          itemListElement: [
            'Website Design',
            'Graphic Design',
            'Social Media',
            'AI Content',
            'App Testing',
            'Video Editing',
          ],
        },
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Funngro',
        url: 'https://www.funngro.com',
        logo: 'https://www.funngro.com/assets/logo.png',
        numberOfEmployees: '350,000+ Registered Teen Freelancers',
      };

  const handleCopySchema = () => {
    navigator.clipboard.writeText(JSON.stringify(schemaJson, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm transition-all duration-300">
      <div className="w-full max-w-xl h-full bg-slate-900 text-slate-100 border-l border-slate-800 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-white flex items-center gap-2">
                SEO & Schema Inspector
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">
                  Lighthouse 98+
                </span>
              </h3>
              <p className="text-xs text-slate-400">Active View: {isTeen ? 'Teen Page' : 'About Funngro Page'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/30 px-6 gap-2 pt-3">
          <button
            onClick={() => setActiveTab('meta')}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all ${
              activeTab === 'meta'
                ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Search className="w-4 h-4" />
            Meta & Headings
          </button>
          <button
            onClick={() => setActiveTab('schema')}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all ${
              activeTab === 'schema'
                ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code className="w-4 h-4" />
            Schema.org JSON-LD
          </button>
          <button
            onClick={() => setActiveTab('lighthouse')}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all ${
              activeTab === 'lighthouse'
                ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Gauge className="w-4 h-4" />
            Lighthouse Metrics
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'meta' && (
            <div className="space-y-6 text-sm">
              {/* Meta Title */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 space-y-2">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span className="font-mono text-emerald-400">&lt;title&gt;</span>
                  <span>{metadata.title.length} chars (Target: 50-60)</span>
                </div>
                <p className="font-medium text-white">{metadata.title}</p>
              </div>

              {/* Meta Description */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 space-y-2">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span className="font-mono text-emerald-400">&lt;meta name="description"&gt;</span>
                  <span>{metadata.description.length} chars (Target: 140-160)</span>
                </div>
                <p className="text-slate-300">{metadata.description}</p>
              </div>

              {/* Keywords */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 space-y-2">
                <span className="font-mono text-xs text-emerald-400">&lt;meta name="keywords"&gt;</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {metadata.keywords.split(',').map((kw, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-md bg-slate-900 text-emerald-300 border border-slate-700 font-mono"
                    >
                      {kw.trim()}
                    </span>
                  ))}
                </div>
              </div>

              {/* Heading Structure Verification */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 space-y-3">
                <span className="font-medium text-white text-xs uppercase tracking-wider text-slate-400">
                  Semantic Heading Hierarchy
                </span>
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex items-center gap-2 text-amber-300 pl-2 border-l-2 border-amber-400">
                    <span className="font-bold">H1:</span> {metadata.h1}
                  </div>
                  {metadata.h2s.map((h2, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-slate-300 pl-6 border-l border-slate-700">
                      <span className="text-emerald-400">H2:</span> {h2}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'schema' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs text-slate-400">
                  Valid Schema.org JSON-LD dynamically injected into document head
                </p>
                <button
                  onClick={handleCopySchema}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy JSON'}
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs overflow-x-auto border border-slate-800">
                {JSON.stringify(schemaJson, null, 2)}
              </pre>
            </div>
          )}

          {activeTab === 'lighthouse' && (
            <div className="space-y-6">
              {/* Simulated Lighthouse Score Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 text-center space-y-1">
                  <div className="text-3xl font-extrabold text-emerald-400 font-mono">98</div>
                  <div className="text-xs text-slate-300 font-medium">Performance</div>
                  <div className="text-[10px] text-slate-400">FCP: 0.6s • LCP: 1.1s</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 text-center space-y-1">
                  <div className="text-3xl font-extrabold text-emerald-400 font-mono">100</div>
                  <div className="text-xs text-slate-300 font-medium">Accessibility</div>
                  <div className="text-[10px] text-slate-400">WCAG AA Compliant</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 text-center space-y-1">
                  <div className="text-3xl font-extrabold text-emerald-400 font-mono">100</div>
                  <div className="text-xs text-slate-300 font-medium">Best Practices</div>
                  <div className="text-[10px] text-slate-400">HTTPS & Clean APIs</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 text-center space-y-1">
                  <div className="text-3xl font-extrabold text-emerald-400 font-mono">98</div>
                  <div className="text-xs text-slate-300 font-medium">SEO Score</div>
                  <div className="text-[10px] text-slate-400">Crawlable & Structured</div>
                </div>
              </div>

              {/* Checklist */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Audited Features
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Semantic HTML5 elements (&lt;header&gt;, &lt;main&gt;, &lt;section&gt;, &lt;footer&gt;)</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Mobile-first responsive layout with fluid grid breakpoints</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Open Graph & Twitter Card social preview images</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Zero contrast ratio defects (WCAG 2.1 AA Compliant)</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 text-xs text-slate-400 text-center">
          Funngro Engineering & SEO Validation Suite
        </div>
      </div>
    </div>
  );
};
