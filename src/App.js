import React, { useState } from 'react';
import { Code2, Zap, LayoutTemplate, Copy, ArrowRight, Github, Globe, Terminal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LiveRenderer from './components/LiveRenderer';

const NexusLandingPage = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const currentLang = (i18n.language || 'en').split('-')[0];

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLangMenuOpen(false);
  };

  const Navigation = () => (
    <nav className="sticky top-0 z-50 bg-zinc-950 border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          type="button"
          className="flex items-center gap-2.5 text-left"
          onClick={() => setCurrentPage('home')}
        >
          <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
            <Code2 className="w-4 h-4 text-zinc-100" />
          </div>
          <span className="text-base font-semibold tracking-tight text-zinc-100">
            {t('app.title')}
          </span>
        </button>

        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen(prev => !prev)}
              className="text-zinc-400 hover:text-zinc-100 transition-colors flex items-center gap-1.5 px-2.5 py-1.5 rounded-md hover:bg-zinc-900"
              aria-expanded={langMenuOpen}
              aria-label="Select language"
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs font-medium uppercase">{currentLang}</span>
            </button>
            {langMenuOpen && (
              <div className="absolute right-0 mt-1 w-36 bg-zinc-900 rounded-lg border border-zinc-800 py-1 z-50">
                <button
                  type="button"
                  onClick={() => changeLanguage('en')}
                  className={`block w-full text-left px-3 py-1.5 text-xs hover:bg-zinc-800 ${currentLang === 'en' ? 'text-zinc-100 font-medium' : 'text-zinc-400'}`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => changeLanguage('es')}
                  className={`block w-full text-left px-3 py-1.5 text-xs hover:bg-zinc-800 ${currentLang === 'es' ? 'text-zinc-100 font-medium' : 'text-zinc-400'}`}
                >
                  Español
                </button>
                <button
                  type="button"
                  onClick={() => changeLanguage('hi')}
                  className={`block w-full text-left px-3 py-1.5 text-xs hover:bg-zinc-800 ${currentLang === 'hi' ? 'text-zinc-100 font-medium' : 'text-zinc-400'}`}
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
            className="text-zinc-400 hover:text-zinc-100 transition-colors p-1.5"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <button
            type="button"
            className="primary-button px-4 py-2 rounded-lg text-sm flex items-center gap-1.5"
            onClick={() => setCurrentPage('builder')}
          >
            {t('app.start_building')}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </nav>
  );

  const HeroSection = () => (
    <section className="pt-20 pb-16 border-b border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-400 mb-6">
            <Terminal className="w-3.5 h-3.5 text-indigo-400" />
            <span>{t('hero.badge')}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-zinc-100 leading-[1.1] mb-6">
            {t('hero.title_part_1')}{' '}
            <span className="text-zinc-400">{t('hero.title_part_2')}</span>
          </h1>

          <p
            className="text-base sm:text-lg text-zinc-400 mb-8 max-w-2xl leading-relaxed"
            spellCheck={false}
          >
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="primary-button text-sm px-5 py-2.5 rounded-lg flex items-center gap-2"
              onClick={() => setCurrentPage('builder')}
            >
              {t('hero.open_builder')}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="secondary-button text-sm px-5 py-2.5 rounded-lg"
              onClick={() => document.getElementById('features')?.scrollIntoView()}
            >
              {t('hero.learn_more')}
            </button>
          </div>
        </div>

        {/* Clean static workspace preview */}
        <div className="mt-14 surface-panel rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800 bg-zinc-950">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            </div>
            <span className="text-xs font-mono text-zinc-500">builder.nexus.local</span>
            <div className="w-10" />
          </div>
          <div className="grid md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-zinc-800">
            <div className="md:col-span-5 p-6 bg-zinc-950/60">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                Prompt
              </div>
              <div className="p-3.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-zinc-300 leading-relaxed mb-4">
                “Create a clean SaaS pricing page with 3 tiers, toggleable billing, and a minimal dark header.”
              </div>
              <div className="text-xs font-mono text-zinc-500">
                Streaming HTML &amp; CSS to live preview...
              </div>
            </div>
            <div className="md:col-span-7 p-6 bg-zinc-900">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                Generated Output
              </div>
              <pre className="text-xs font-mono text-zinc-300 overflow-x-auto leading-relaxed">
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
      </div>
    </section>
  );

  const FeaturesSection = () => {
    const features = [
      {
        icon: Zap,
        title: t('features.instant.title'),
        description: t('features.instant.desc')
      },
      {
        icon: LayoutTemplate,
        title: t('features.modern.title'),
        description: t('features.modern.desc')
      },
      {
        icon: Copy,
        title: t('features.export.title'),
        description: t('features.export.desc')
      }
    ];

    return (
      <section id="features" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100 mb-3">
              {t('features.title')}
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              {t('features.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((item, idx) => (
              <div
                key={idx}
                className="surface-panel p-6 rounded-xl"
              >
                <div className="w-9 h-9 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center mb-5">
                  <item.icon className="w-4 h-4 text-zinc-300" />
                </div>
                <h3 className="text-base font-semibold text-zinc-100 mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  return (
    <div className="app-container">
      {currentPage === 'home' ? (
        <>
          <Navigation />
          <main className="main-content">
            <HeroSection />
            <FeaturesSection />
          </main>
          <footer className="py-8 text-center text-sm text-zinc-500 border-t border-zinc-900">
            <p>{t('footer.text', { year: new Date().getFullYear() })}</p>
          </footer>
        </>
      ) : (
        <LiveRenderer onNavigateHome={() => setCurrentPage('home')} />
      )}
    </div>
  );
};

export default NexusLandingPage;