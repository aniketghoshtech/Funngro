import React, { useState, useEffect } from 'react';
import { PageType, ThemeType, Project } from './types';
import { SeoHead } from './components/SeoHead';
import { SeoDrawer } from './components/SeoDrawer';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { TeenPage } from './pages/TeenPage';
import { AboutPage } from './pages/AboutPage';
import { AiSkillMatcherModal } from './components/AiSkillMatcherModal';
import { ProjectApplyModal } from './components/ProjectApplyModal';
import { AuthModal } from './components/AuthModal';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('teen');
  const [theme, setTheme] = useState<ThemeType>('dark');

  // Modals state
  const [seoDrawerOpen, setSeoDrawerOpen] = useState(false);
  const [aiMatcherOpen, setAiMatcherOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authRole, setAuthRole] = useState<'teen' | 'company'>('teen');

  // Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleOpenAuth = (role: 'teen' | 'company' = 'teen') => {
    setAuthRole(role);
    setAuthModalOpen(true);
  };

  const handleOpenCalculator = () => {
    if (currentPage !== 'teen') {
      setCurrentPage('teen');
      setTimeout(() => {
        const el = document.getElementById('calculator-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('calculator-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* SEO & Meta Head Component */}
      <SeoHead page={currentPage} />

      {/* Global Navigation */}
      <Navbar
        currentPage={currentPage}
        onPageChange={(p) => {
          setCurrentPage(p);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenAiMatcher={() => setAiMatcherOpen(true)}
        onOpenCalculator={handleOpenCalculator}
        onOpenSeoDrawer={() => setSeoDrawerOpen(true)}
        onOpenAuth={handleOpenAuth}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {currentPage === 'teen' ? (
          <TeenPage
            onOpenAuth={handleOpenAuth}
            onOpenAiMatcher={() => setAiMatcherOpen(true)}
            onSelectProject={(proj) => setSelectedProject(proj)}
          />
        ) : (
          <AboutPage onOpenAuth={handleOpenAuth} />
        )}
      </main>

      {/* Footer */}
      <Footer
        onPageChange={(p) => {
          setCurrentPage(p);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAuth={handleOpenAuth}
        onOpenSeoDrawer={() => setSeoDrawerOpen(true)}
      />

      {/* SEO Inspector Drawer */}
      <SeoDrawer
        isOpen={seoDrawerOpen}
        onClose={() => setSeoDrawerOpen(false)}
        page={currentPage}
      />

      {/* AI Skill Matcher Modal */}
      <AiSkillMatcherModal
        isOpen={aiMatcherOpen}
        onClose={() => setAiMatcherOpen(false)}
        onApplyProjectTitle={(title) => {
          showToast(`Opening application for "${title}"`);
        }}
      />

      {/* Project Application Detail Modal */}
      <ProjectApplyModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        onSubmitSuccess={() => {
          showToast('Project Application submitted successfully!');
        }}
      />

      {/* Auth / Sign-up Modal */}
      <AuthModal
        isOpen={authModalOpen}
        initialRole={authRole}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(name, role) => {
          showToast(`Welcome to Funngro, ${name}! (${role === 'teen' ? 'Teen Freelancer' : 'Company Partner'})`);
        }}
      />

      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-900 text-white border border-emerald-500/40 shadow-2xl animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="p-1 rounded-lg text-slate-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
