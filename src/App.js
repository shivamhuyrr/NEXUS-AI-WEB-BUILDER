import React, { useState, useEffect, Suspense, lazy } from 'react';
import {
  Code2,
  Zap,
  LayoutTemplate,
  Copy,
  ArrowRight,
  Github,
  Globe,
  Terminal,
  Lightbulb,
  LogIn,
  LogOut,
  ChevronDown,
  User as UserIcon,
  Loader2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SignInModal from './components/SignInModal';
import { AppProvider, useAppContext } from './context/AppContext';

const LiveRenderer = lazy(() => import('./components/LiveRenderer'));

const Navigation = ({
  t,
  currentLang,
  langMenuOpen,
  setLangMenuOpen,
  changeLanguage,
  onNavigateHome,
  onOpenBuilder,
}) => {
  const { theme, toggleTheme, user, openAuthModal, signOut } = useAppContext();

  return (
    <nav className="sticky top-0 z-40 bg-white/95 dark:bg-zinc-950/95 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          className="interactive-btn flex items-center gap-2.5 text-left"
          onClick={onNavigateHome}
        >
          <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
            <Code2 className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
          </div>
          <span className="font-display text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            {t('app.title')}
          </span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Bulb Light/Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="interactive-btn p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Lightbulb className={`w-4 h-4 ${theme === 'light' ? 'text-amber-500' : 'text-zinc-300'}`} />
          </button>

          {/* Language Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              className="interactive-btn text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900"
              aria-expanded={langMenuOpen}
              aria-label="Select language"
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs font-medium uppercase">{currentLang}</span>
            </button>
            {langMenuOpen && (
              <div className="absolute right-0 mt-1 w-36 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 py-1 z-50 shadow-lg">
                <button
                  type="button"
                  onClick={() => changeLanguage('en')}
                  className={`block w-full text-left px-3 py-1.5 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-800 ${currentLang === 'en' ? 'text-zinc-900 dark:text-zinc-100 font-semibold' : 'text-zinc-500 dark:text-zinc-400'}`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => changeLanguage('es')}
                  className={`block w-full text-left px-3 py-1.5 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-800 ${currentLang === 'es' ? 'text-zinc-900 dark:text-zinc-100 font-semibold' : 'text-zinc-500 dark:text-zinc-400'}`}
                >
                  Español
                </button>
                <button
                  type="button"
                  onClick={() => changeLanguage('hi')}
                  className={`block w-full text-left px-3 py-1.5 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-800 ${currentLang === 'hi' ? 'text-zinc-900 dark:text-zinc-100 font-semibold' : 'text-zinc-500 dark:text-zinc-400'}`}
                >
                  हिंदी (Hindi)
                </button>
              </div>
            )}
          </div>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="interactive-btn hidden sm:flex text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 p-1.5"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          {/* Sign In / Sign Out */}
          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                <UserIcon className="w-3.5 h-3.5" />
                {user.name}
              </span>
              <button
                type="button"
                onClick={signOut}
                className="secondary-button px-3 py-1.5 rounded-lg text-xs sm:text-sm flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={openAuthModal}
              className="secondary-button px-3 py-1.5 rounded-lg text-xs sm:text-sm flex items-center gap-1.5"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In
            </button>
          )}

          <button
            type="button"
            className="group primary-button px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm flex items-center gap-1.5"
            onClick={onOpenBuilder}
          >
            {t('app.start_building')}
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </nav>
  );
};

const HeroSection = ({ t, onOpenBuilder }) => (
  <section className="pt-20 pb-24 border-b border-zinc-200 dark:border-zinc-900 min-h-[calc(100vh-4rem)] flex flex-col justify-center">
    <div className="max-w-6xl mx-auto px-6">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-6">
          <Terminal className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>{t('hero.badge')}</span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100 leading-[1.08] mb-6">
          {t('hero.title_part_1')}{' '}
          <span className="text-indigo-600 dark:text-indigo-400">{t('hero.title_part_2')}</span>
        </h1>

        <p
          className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl leading-relaxed"
          spellCheck={false}
        >
          {t('hero.subtitle')}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="group primary-button text-sm px-5 py-2.5 rounded-lg flex items-center gap-2"
            onClick={onOpenBuilder}
          >
            {t('hero.open_builder')}
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
          <button
            type="button"
            className="group secondary-button text-sm px-5 py-2.5 rounded-lg flex items-center gap-1.5"
            onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {t('hero.learn_more')}
            <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Clean static workspace preview */}
      <div className="mt-14 surface-panel rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>
          <span className="text-xs font-mono text-zinc-500">builder.nexus.local</span>
          <div className="w-10" />
        </div>
        <div className="grid md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800">
          <div className="md:col-span-5 p-6 bg-zinc-50/70 dark:bg-zinc-950/60">
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
              Prompt
            </div>
            <div className="p-3.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
              “Create a clean SaaS pricing page with 3 tiers, toggleable billing, and a minimal header.”
            </div>
            <div className="text-xs font-mono text-zinc-500">
              Streaming HTML &amp; CSS to live preview...
            </div>
          </div>
          <div className="md:col-span-7 p-6 bg-white dark:bg-zinc-900">
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
              Generated Output
            </div>
            <pre className="text-xs font-mono text-zinc-700 dark:text-zinc-300 overflow-x-auto leading-relaxed">
{`<section class="pricing-grid">
  <article class="tier-card">
    <h3>Starter</h3>
    <p class="price">$19<span>/mo</span></p>
  </article>
  <article class="tier-card featured">
    <h3>Pro</h3>
    <p class="price">$49<span>/mo</span></p>
  </article>
</section>`}
            </pre>
          </div>
        </div>
      </div>
      {/* Scroll down cue */}
      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
          className="interactive-btn inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
        >
          <span>Scroll down</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
        </button>
      </div>
    </div>
  </section>
);

const FeaturesSection = ({ t }) => {
  const features = [
    {
      icon: Zap,
      title: t('features.instant.title'),
      description: t('features.instant.desc'),
    },
    {
      icon: LayoutTemplate,
      title: t('features.modern.title'),
      description: t('features.modern.desc'),
    },
    {
      icon: Copy,
      title: t('features.export.title'),
      description: t('features.export.desc'),
    },
  ];

  return (
    <section id="features" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12 max-w-2xl reveal-on-scroll">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100 mb-3">
            {t('features.title')}
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-base leading-relaxed">
            {t('features.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="surface-panel p-6 rounded-xl reveal-on-scroll hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center mb-5">
                <item.icon className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />
              </div>
              <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const NexusLandingContent = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { t, i18n } = useTranslation();

  const currentLang = (i18n.language || 'en').split('-')[0];

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLangMenuOpen(false);
  };

  // Top scroll progress bar
  useEffect(() => {
    if (currentPage !== 'home') {
      setScrollProgress(0);
      return;
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  // Scroll-down reveal animation observer
  useEffect(() => {
    if (currentPage !== 'home') return;

    const elements = document.querySelectorAll('.reveal-on-scroll');
    if (typeof window.IntersectionObserver !== 'function') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentPage]);

  return (
    <div className="app-container">
      {currentPage === 'home' ? (
        <>
          <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
          <Navigation
            t={t}
            currentLang={currentLang}
            langMenuOpen={langMenuOpen}
            setLangMenuOpen={setLangMenuOpen}
            changeLanguage={changeLanguage}
            onNavigateHome={() => setCurrentPage('home')}
            onOpenBuilder={() => setCurrentPage('builder')}
          />
          <main className="main-content">
            <HeroSection t={t} onOpenBuilder={() => setCurrentPage('builder')} />
            <FeaturesSection t={t} />
          </main>
          <footer className="py-8 text-center text-sm text-zinc-500 border-t border-zinc-200 dark:border-zinc-900">
            <p>{t('footer.text', { year: new Date().getFullYear() })}</p>
          </footer>
        </>
      ) : (
        <Suspense
          fallback={
            <div className="flex-1 flex items-center justify-center gap-2 text-sm text-zinc-500">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Loading builder...</span>
            </div>
          }
        >
          <LiveRenderer onNavigateHome={() => setCurrentPage('home')} />
        </Suspense>
      )}
      <SignInModal />
    </div>
  );
};

const NexusLandingPage = () => (
  <AppProvider>
    <NexusLandingContent />
  </AppProvider>
);

export default NexusLandingPage;
