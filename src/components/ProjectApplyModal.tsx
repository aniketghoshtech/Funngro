import React, { useState } from 'react';
import { Project } from '../types';
import { X, ShieldCheck, CheckCircle2, Clock, MapPin, Award, Send, AlertCircle, FileText } from 'lucide-react';

interface ProjectApplyModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmitSuccess: () => void;
}

export const ProjectApplyModal: React.FC<ProjectApplyModalProps> = ({
  project,
  isOpen,
  onClose,
  onSubmitSuccess,
}) => {
  const [pitchMessage, setPitchMessage] = useState('');
  const [portfolioLink, setPortfolioLink] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !project) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      onSubmitSuccess();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl text-slate-900 dark:text-white overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={project.companyLogo}
              alt={project.company}
              className="w-12 h-12 rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  {project.category}
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  Verified Company
                </span>
              </div>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">{project.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Stipend & Timeline highlights */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/10 border border-emerald-500/20 text-center">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Stipend</div>
              <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
                {project.payout}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Duration</div>
              <div className="text-base font-bold text-slate-800 dark:text-white">{project.duration}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Spots Left</div>
              <div className="text-base font-bold text-amber-600 dark:text-amber-400 font-mono">
                {project.spotsLeft} Open
              </div>
            </div>
          </div>

          {/* Description & Deliverables */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Project Brief
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>

            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 pt-2">
              Expected Deliverables:
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              {project.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <h4 className="font-bold text-slate-900 dark:text-white text-base">Application Submitted!</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                The hiring manager at {project.company} will review your application and reply within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Submit Your Application
              </h4>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                  Why are you a good fit for this project?
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Introduce yourself, mention relevant tools you know, and your availability..."
                  value={pitchMessage}
                  onChange={(e) => setPitchMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-emerald-500 transition-all resize-none"
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                  Portfolio / Sample Work Link (Behance, GitHub, Drive, Canva, etc.)
                </label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/..."
                  value={portfolioLink}
                  onChange={(e) => setPortfolioLink(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-emerald-500 transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit Application to {project.company}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
