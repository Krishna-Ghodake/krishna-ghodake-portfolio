import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import { Analytics } from '@vercel/analytics/react';
import Hero from './components/Hero';
import Story from './components/Story';
import HorizontalProjectSlider from './components/HorizontalProjectSlider';
import LabResearch from './components/LabResearch';
import CapabilitiesToolkit from './components/CapabilitiesToolkit';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import FeaturedBadgeModal from './components/FeaturedBadgeModal';
import CustomCursor from './components/CustomCursor';
import ScrollProgressBar from './components/ScrollProgressBar';
import CinematicPreloader from './components/CinematicPreloader';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

export const ROUTES = [
  { id: 'home', path: '/', label: 'Home', title: '00 // Overview' },
  { id: 'dossier', path: '/dossier', label: 'Dossier', title: '01 // Engineering Dossier' },
  { id: 'projects', path: '/projects', label: 'Projects', title: '02 // Selected Systems' },
  { id: 'stack', path: '/stack', label: 'Stack', title: '03 // Capabilities & Stack' },
  { id: 'research', path: '/research', label: 'Research', title: '04 // Systems Lab' },
  { id: 'certs', path: '/certs', label: 'Certs', title: '05 // Technical Credentials' },
  { id: 'contact', path: '/contact', label: 'Contact', title: '06 // Contact & Dispatch' },
];

function normalizeRoute(pathname) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const found = ROUTES.find((r) => r.path === clean);
  return found ? found.id : 'home';
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBadgeModalOpen, setIsBadgeModalOpen] = useState(false);
  const [activePage, setActivePage] = useState(() => normalizeRoute(window.location.pathname));

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const onPopState = () => {
      setActivePage(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Lock background page scroll whenever any popup/modal is open
  useEffect(() => {
    const anyModalOpen = isModalOpen || isBadgeModalOpen;
    if (anyModalOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [isModalOpen, isBadgeModalOpen]);

  const navigateTo = (pageId) => {
    const targetRoute = ROUTES.find((r) => r.id === pageId) || ROUTES[0];
    setActivePage(targetRoute.id);
    if (window.location.pathname !== targetRoute.path) {
      window.history.pushState({}, '', targetRoute.path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentIdx = ROUTES.findIndex((r) => r.id === activePage);
  const prevRoute = currentIdx > 0 ? ROUTES[currentIdx - 1] : null;
  const nextRoute = currentIdx < ROUTES.length - 1 ? ROUTES[currentIdx + 1] : ROUTES[0];

  const handlePreloaderComplete = () => {
    setLoading(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-[#060405] text-[#F8FAFC] relative selection:bg-[#CE0304] selection:text-white flex flex-col justify-between">
      {/* Interactive Boot Curtain */}
      <AnimatePresence mode="wait">
        {loading && (
          <CinematicPreloader onComplete={handlePreloaderComplete} />
        )}
      </AnimatePresence>

      {/* Top Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Precision Cursor Reticle */}
      <CustomCursor />

      {/* Multi-Page Navigation Bar */}
      <Navbar
        isModalOpen={isModalOpen || isBadgeModalOpen}
        activePage={activePage}
        onNavigate={navigateTo}
      />

      <Analytics />

      {/* Multi-Page View Router with Smooth Motion Transitions */}
      <main className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <>
                <Hero preloaderComplete={!loading} onNavigate={navigateTo} />

                {/* Interactive Page Index Portal on Home */}
                <section className="py-12 sm:py-20 studio-dark-bg border-b border-white/10">
                  <div className="container mx-auto px-4 sm:px-8 lg:px-10 max-w-7xl space-y-6 sm:space-y-8 text-left">
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-6">
                      <div className="space-y-2">
                        <div className="index-tick text-slate-300">MULTI-PAGE ARCHITECTURE</div>
                        <h2 className="font-condensed text-4xl sm:text-6xl text-white leading-none">
                          EXPLORE <span className="text-[#CE0304]">SECTIONS</span>
                        </h2>
                      </div>
                      <span className="font-mono-code text-xs text-slate-400">
                        Select any module to open its dedicated view
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {ROUTES.filter((r) => r.id !== 'home').map((route) => (
                        <motion.button
                          key={route.id}
                          type="button"
                          whileHover={{ y: -4 }}
                          onClick={() => navigateTo(route.id)}
                          className="bg-[#0B0B0E] border border-white/15 hover:border-[#CE0304] p-6 rounded-xl text-left cursor-pointer transition-all group flex items-center justify-between gap-4 relative overflow-hidden"
                        >
                          <div className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full smoky-orb-crimson opacity-0 group-hover:opacity-60 transition-opacity pointer-events-none" />
                          <div className="relative z-10 space-y-1">
                            <span className="font-mono-code text-[11px] text-[#CE0304] font-bold">
                              {route.title}
                            </span>
                            <div className="font-condensed text-3xl text-[#F6F5F0] group-hover:text-[#CE0304] transition-colors">
                              {route.label}
                            </div>
                          </div>
                          <div className="relative z-10 w-10 h-10 rounded-full border border-white/20 group-hover:bg-[#CE0304] group-hover:border-[#CE0304] flex items-center justify-center transition-colors">
                            <ArrowUpRight className="w-4 h-4 text-white" />
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </section>

                <Contact onNavigate={navigateTo} />
              </>
            )}

            {activePage === 'dossier' && (
              <div className="pt-16">
                <Story onModalStateChange={(open) => setIsModalOpen(open)} onNavigate={navigateTo} />
              </div>
            )}

            {activePage === 'projects' && (
              <div className="pt-16">
                <HorizontalProjectSlider onModalStateChange={(open) => setIsModalOpen(open)} />
              </div>
            )}

            {activePage === 'stack' && (
              <div className="pt-16">
                <CapabilitiesToolkit onModalStateChange={(open) => setIsModalOpen(open)} onNavigate={navigateTo} />
              </div>
            )}

            {activePage === 'research' && (
              <div className="pt-16">
                <LabResearch onModalStateChange={(open) => setIsModalOpen(open)} />
              </div>
            )}

            {activePage === 'certs' && (
              <div className="pt-16">
                <Certificates onModalStateChange={(open) => setIsModalOpen(open)} />
              </div>
            )}

            {activePage === 'contact' && (
              <div className="pt-16">
                <Contact onNavigate={navigateTo} />
              </div>
            )}

            {/* Page-to-Page Sequential Navigator Bar on Subpages */}
            {activePage !== 'home' && (
              <div className="bg-[#060405] border-t border-white/15 py-6 sm:py-8 px-4 sm:px-10">
                <div className="max-w-7xl mx-auto grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-3 sm:gap-4">
                  {prevRoute ? (
                    <button
                      type="button"
                      onClick={() => navigateTo(prevRoute.id)}
                      className="btn-architectural-dark text-xs justify-center sm:justify-start"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                      <span className="truncate">Prev: {prevRoute.label}</span>
                    </button>
                  ) : (
                    <div className="hidden sm:block" />
                  )}

                  {nextRoute && (
                    <button
                      type="button"
                      onClick={() => navigateTo(nextRoute.id)}
                      className={`btn-crimson text-xs justify-center sm:order-3 ${!prevRoute ? 'col-span-2 sm:col-span-1' : ''}`}
                    >
                      <span className="truncate">Next: {nextRoute.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="col-span-2 sm:col-span-1 sm:order-2 font-mono-code text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 sm:py-2 rounded-full bg-[#F6F5F0] text-[#060405] hover:bg-[#CE0304] hover:text-white transition-colors cursor-pointer text-center"
                  >
                    Overview Home
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Featured Badge Award Modal */}
      <FeaturedBadgeModal
        isOpen={isBadgeModalOpen}
        onClose={() => setIsBadgeModalOpen(false)}
      />
    </div>
  );
}
