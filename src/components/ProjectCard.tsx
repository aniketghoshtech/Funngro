import React from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { ArrowUpRight, Clock, MapPin, Star, ShieldCheck, Zap } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.215, 0.61, 0.355, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
      onClick={() => onSelect(project)}
      className="group relative flex flex-col justify-between p-6 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-500/40 dark:hover:border-emerald-500/40 transition-all duration-300 cursor-pointer overflow-hidden backdrop-blur-sm"
    >
      {/* Subtle background glow on hover */}
      <div className="absolute -right-16 -top-16 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/15 transition-all duration-500"></div>

      {/* Top Tag & Rating */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-[11px] font-bold font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-emerald-500" />
            {project.category}
          </span>
          <div className="flex items-center gap-1 text-xs font-semibold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>{project.rating}</span>
          </div>
        </div>

        {/* Company & Title */}
        <div className="flex items-start gap-3.5 mb-3">
          <img
            src={project.companyLogo}
            alt={project.company}
            className="w-12 h-12 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300"
          />
          <div>
            <h4 className="font-extrabold text-base text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
              {project.title}
            </h4>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
              <span>{project.company}</span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 inline" />
            </p>
          </div>
        </div>

        {/* Description snippet */}
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 mb-4 font-normal">
          {project.description}
        </p>

        {/* Required Skills tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.skillsRequired.map((skill, idx) => (
            <span
              key={idx}
              className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Payout & Action */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold font-mono">Project Stipend</div>
          <div className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
            {project.payout}
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors bg-slate-100 dark:bg-slate-800 group-hover:bg-emerald-500/10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 group-hover:border-emerald-500/30 shadow-sm"
        >
          Apply
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </motion.button>
      </div>
    </motion.div>
  );
};

