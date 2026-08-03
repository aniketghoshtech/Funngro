import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project, Testimonial, FaqItem } from '../types';
import { PROJECTS_DATA, TESTIMONIALS_DATA, FAQ_DATA } from '../data/mockData';
import { ProjectCard } from '../components/ProjectCard';
import { EarningsCalculator } from '../components/EarningsCalculator';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Briefcase,
  CheckCircle2,
  Clock,
  Lock,
  Star,
  Zap,
  UserCheck,
  TrendingUp,
  ChevronRight,
  FileCheck2,
  Wallet,
  GraduationCap,
} from 'lucide-react';

interface TeenPageProps {
  onOpenAuth: (role?: 'teen' | 'company') => void;
  onOpenAiMatcher: () => void;
  onSelectProject: (project: Project) => void;
}

export const TeenPage: React.FC<TeenPageProps> = ({
  onOpenAuth,
  onOpenAiMatcher,
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    'Website Design',
    'Graphic Design',
    'Social Media',
    'AI Content',
    'App Testing',
    'Video Editing',
  ];

  const filteredProjects = PROJECTS_DATA.filter((p) =>
    activeCategory === 'All' ? true : p.category === activeCategory
  );

  return (
    <div className="space-y-24 pb-20 overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:py-24">
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 dark:bg-emerald-500/15 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6 text-center lg:text-left"
            >
              {/* Trust Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-emerald-500 animate-spin" />
                <span>Over 350,000+ Indian Teens Earning Real Income</span>
              </motion.div>

              {/* Main Heading H1 */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                Earn Real Money with <br className="hidden sm:block" />
                <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400 bg-clip-text text-transparent">
                  Your Skills
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Funngro connects talented teenagers with real companies. Build experience, earn money, and start your career while studying.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onOpenAuth('teen')}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base shadow-xl shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 group"
                >
                  Start Earning
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    const el = document.getElementById('popular-projects-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-bold text-base hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                >
                  Explore Projects
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Key Bullet Points */}
              <div className="pt-6 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-wrap justify-center lg:justify-start gap-6 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Verified Indian Startups</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-500" />
                  <span>100% Escrow Protection</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-500" />
                  <span>3-10 Hours / Week</span>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Mockup Showcase */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto max-w-md">
                {/* Floating Glassmorphic Stat Card 1 */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  className="absolute -top-6 -left-6 z-20 p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-xl space-y-1"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <TrendingUp className="w-4 h-4" />
                    <span>Avg Teen Earnings</span>
                  </div>
                  <div className="text-xl font-black font-mono text-slate-900 dark:text-white">
                    ₹6,500 <span className="text-xs text-slate-500 font-sans font-normal">/ project</span>
                  </div>
                </motion.div>

                {/* Main Hero Card Container */}
                <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white border border-slate-800 shadow-2xl space-y-5 relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                      LIVE TEEN DASHBOARD
                    </span>
                  </div>

                  {/* Sample Active Teen Profile */}
                  <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80"
                      alt="Aarav S"
                      className="w-12 h-12 rounded-xl object-cover border-2 border-emerald-500"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-white">Aarav Sharma (Class 12)</h4>
                        <span className="text-xs text-emerald-400 font-mono font-bold">₹42,500 Earned</span>
                      </div>
                      <p className="text-[11px] text-slate-400">Web & UI Designer • 7 Projects Completed</p>
                    </div>
                  </div>

                  {/* Project Sample Item */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-slate-400 font-mono">
                      <span>ACTIVE MATCH:</span>
                      <span className="text-emerald-400">Payout Escrowed</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-emerald-400 font-mono">Website Design</span>
                        <div className="text-xs font-bold text-white">E-Commerce Landing Page</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-emerald-400 font-mono">₹7,500</div>
                        <div className="text-[10px] text-slate-400">2 Weeks</div>
                      </div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onOpenAiMatcher}
                    className="w-full py-3 px-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm"
                  >
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    Match My Skills with AI
                  </motion.button>
                </div>

                {/* Floating Glassmorphic Stat Card 2 */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                  className="absolute -bottom-6 -right-6 z-20 p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-xl space-y-1"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-500">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>Company Satisfaction</span>
                  </div>
                  <div className="text-xl font-black font-mono text-slate-900 dark:text-white">
                    4.9 / 5.0 <span className="text-xs text-slate-500 font-sans font-normal">(45k+ reviews)</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. WHY JOIN FUNNGRO (H2: Why Funngro) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-mono">
            Unbeatable Benefits
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Why Join Funngro
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto">
            Everything you need to turn your passion into practical experience and real financial independence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {[
            {
              title: 'Learn from companies',
              description: 'Direct mentorship and feedback from actual founders, CTOs, and creative heads.',
              icon: GraduationCap,
              color: 'from-blue-500/20 to-indigo-500/20 text-blue-500',
            },
            {
              title: 'Work on real projects',
              description: 'No boring homework tasks. Work on live products, apps, and marketing campaigns.',
              icon: Briefcase,
              color: 'from-emerald-500/20 to-teal-500/20 text-emerald-500',
            },
            {
              title: 'Build your portfolio',
              description: 'Accumulate verified work credentials and project reviews before entering college.',
              icon: FileCheck2,
              color: 'from-purple-500/20 to-pink-500/20 text-purple-500',
            },
            {
              title: 'Flexible working hours',
              description: 'Work 3 to 10 hours a week on your own terms. School & exam schedules come first.',
              icon: Clock,
              color: 'from-amber-500/20 to-orange-500/20 text-amber-500',
            },
            {
              title: 'Secure payments',
              description: 'Escrow protected funds guaranteed upon milestone completion directly to your UPI/bank.',
              icon: Wallet,
              color: 'from-emerald-500/20 to-cyan-500/20 text-emerald-400',
            },
          ].map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700/50`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. POPULAR PROJECTS (H2: Popular Projects) */}
      <section id="popular-projects-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-mono">
              Live Gigs Open Now
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
              Popular Projects
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
              Explore open project briefs from verified Indian startups and D2C brands.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative text-xs px-3.5 py-2 rounded-xl font-bold transition-all ${
                  activeCategory === cat
                    ? 'text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeCategoryBg"
                    className="absolute inset-0 bg-emerald-600 rounded-xl shadow-md"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} onSelect={onSelectProject} />
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* 4. EARNINGS CALCULATOR SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EarningsCalculator onStartEarning={() => onOpenAuth('teen')} />
      </section>

      {/* 5. HOW IT WORKS (H2: How It Works) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-14">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-mono">
            Simple 5-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How It Works
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto">
            From registration to your first payout, getting started on Funngro takes less than 5 minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
          {[
            {
              step: '01',
              title: 'Create Account',
              desc: 'Sign up for free in 60 seconds with your mobile number and parent consent.',
            },
            {
              step: '02',
              title: 'Complete Profile',
              desc: 'Add your skills, sample work, or school projects to showcase your talent.',
            },
            {
              step: '03',
              title: 'Apply for Projects',
              desc: 'Browse hundreds of open gigs and submit your pitch to companies.',
            },
            {
              step: '04',
              title: 'Finish Work',
              desc: 'Collaborate with company leads inside Funngro to deliver on time.',
            },
            {
              step: '05',
              title: 'Get Paid',
              desc: 'Receive direct bank transfer or UPI payout once work is approved.',
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 hover:border-emerald-500/40 transition-all hover:shadow-lg"
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono font-black text-sm flex items-center justify-center border border-emerald-500/20">
                {item.step}
              </div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. SUCCESS STORIES (H2: Success Stories) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-mono">
            Real Teens • Real Earnings
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Success Stories
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto">
            Read inspiring journeys from teenagers across India building early careers on Funngro.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -4 }}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-6 hover:shadow-xl hover:border-emerald-500/30 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed font-serif">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-2xl object-cover border-2 border-emerald-500/40"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{t.name} ({t.age} yrs)</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.role} • {t.city}</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-slate-400 font-medium font-mono">Total Earned</div>
                  <div className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
                    {t.totalEarned}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. FAQ (H2: Frequently Asked Questions) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-mono">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto">
            Everything you and your parents need to know about working safely on Funngro.
          </p>
        </div>

        <FaqAccordion faqs={FAQ_DATA} />
      </section>

      {/* 8. FINAL CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-tr from-emerald-900 via-slate-900 to-slate-950 text-white p-10 md:p-16 border border-emerald-500/30 shadow-2xl text-center space-y-6"
        >
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
            <Zap className="w-4 h-4" />
            Join 350,000+ Teen Freelancers
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight max-w-2xl mx-auto leading-tight">
            Start Your Journey Today
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Turn your extra hours into practical skills, real company experience, and money in your bank account.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onOpenAuth('teen')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-base shadow-xl transition-all"
            >
              Start Earning Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenAiMatcher}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-slate-800/80 hover:bg-slate-800 text-emerald-300 border border-emerald-500/30 font-bold text-base transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              Try AI Skill Matcher
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

