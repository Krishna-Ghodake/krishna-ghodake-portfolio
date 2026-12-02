import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  Menu,
  X,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Command,
  Search,
  Sparkles,
  ExternalLink
} from 'lucide-react';

export default function Navbar({
  isModalOpen = false,
  activePage = 'home',
  onNavigate,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [istTime, setIstTime] = useState('');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');

  const navLinks = [
    { id: 'home', name: 'Home', href: '/' },
    { id: 'dossier', name: 'Dossier', href: '/dossier' },
    { id: 'projects', name: 'Projects', href: '/projects' },
    { id: 'stack', name: 'Stack', href: '/stack' },
    { id: 'research', name: 'Research', href: '/research' },
    { id: 'certs', name: 'Certs', href: '/certs' },
    { id: 'contact', name: 'Contact', href: '/contact' },
  ];

  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        })
      );
    };
    updateClock();
    const t = setInterval(updateClock, 15000);
    return () => clearInterval(t);
  }, []);

  // Keyboard Cmd+K / Ctrl+K Quick Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (paletteOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else if (!isModalOpen) {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
  }, [paletteOpen, isModalOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(id);
    }
  };

  const paletteItems = [
    ...navLinks.map((l) => ({ title: `Open ${l.name} Page`, subtitle: l.href, action: () => handleNavClick(l.id) })),
    ...(PORTFOLIO_DATA.projects || []).map((p) => ({
      title: `Project ${p.projectNumber}: ${p.title}`,
      subtitle: p.category,
      action: () => handleNavClick('projects')
    })),
    {
      title: 'Open Resume PDF',
      subtitle: '/Krishna_Ghodake_Resume.pdf',
      href: PORTFOLIO_DATA.personal.socials.resume
    },
    {
      title: 'Open AutoCA Android APK Build',
      subtitle: 'Expo EAS Preview',
      href: PORTFOLIO_DATA.projects[0]?.apkUrl
    },
    {
      title: 'Open GitHub Profile',
      subtitle: 'Krishna Ghodake',
      href: PORTFOLIO_DATA.personal.socials.github
    },
    {
      title: 'Open LinkedIn Profile',
      subtitle: 'Krishna Ghodake',
      href: PORTFOLIO_DATA.personal.socials.linkedin
    }
  ].filter(
    (item) =>
      item.title.toLowerCase().includes(paletteQuery.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(paletteQuery.toLowerCase())
  );

  return (
    <>
      <header
        className={`fixed top-4 left-0 right-0 z-40 px-4 sm:px-8 transition-transform duration-300 ${
          isModalOpen ? '-translate-y-32 pointer-events-none' : 'translate-y-0'
        }`}
      >
        <div className="max-w-7xl mx-auto bg-[#090A0B]/90 text-white rounded-full border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.45)] px-2.5 sm:px-5 py-1.5 sm:py-2 flex items-center justify-between gap-2 backdrop-blur-xl relative">

          {/* Brand Wordmark */}
          <div className="flex items-center gap-2 min-w-0 relative">
            <motion.button
              type="button"
              onClick={() => {
                if (window.location.pathname === '/') {
                  window.location.reload();
                } else {
                  window.location.assign('/');
                }
              }}
              title="Reload Krishna Ghodake portfolio"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 pl-0.5 sm:pl-1 text-left cursor-pointer border-none bg-transparent group min-w-0"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#CE0304] text-white flex items-center justify-center font-condensed text-sm sm:text-base tracking-wider shadow-[0_0_16px_rgba(206,3,4,0.5)] group-hover:shadow-[0_0_24px_rgba(206,3,4,0.85)] transition-shadow flex-shrink-0">
                KG
              </div>
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-display text-[11px] sm:text-sm font-bold tracking-tight text-white whitespace-nowrap truncate">
                  KRISHNA GHODAKE
                </span>
                <span className="font-mono-code text-[9px] text-slate-400 uppercase tracking-widest hidden sm:inline">
                  Nashik (IST) {istTime}
                </span>
              </div>
            </motion.button>
          </div>

          {/* Center Frosted Glass Navigation Pill */}
          <nav className="hidden lg:flex items-center gap-0.5 bg-white/5 border border-white/10 rounded-full px-1.5 py-1">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <motion.button
                  key={link.id}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative font-mono-code text-[11px] font-medium px-3 py-1.5 rounded-full transition-colors cursor-pointer border-none outline-none ${
                    isActive ? 'text-[#090A0B] font-bold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 bg-[#F6F5F0] rounded-full -z-10"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </motion.button>
              );
            })}
          </nav>

          {/* Right Quick Command + GitHub + Resume */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="px-2.5 py-1.5 rounded-full bg-white/5 border border-white/15 hover:border-[#CE0304] text-[#F6F5F0] hover:text-white font-mono-code text-[10px] font-semibold flex items-center gap-1 cursor-pointer transition-colors"
              title="Quick Navigation (Cmd+K)"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>

            <motion.a
              whileHover={{ scale: 1.08 }}
              href={PORTFOLIO_DATA.personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 border border-white/15 hover:border-[#CE0304] flex items-center justify-center text-[#F6F5F0] hover:text-[#CE0304] transition-colors"
              title="Krishna Ghodake on GitHub"
            >
              <Github className="w-4 h-4" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.08 }}
              href={PORTFOLIO_DATA.personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 border border-white/15 hover:border-[#CE0304] flex items-center justify-center text-[#F6F5F0] hover:text-[#CE0304] transition-colors"
              title="Krishna Ghodake on LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={PORTFOLIO_DATA.personal.socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-code text-[11px] font-semibold uppercase tracking-wider px-4 py-2 rounded-full bg-[#CE0304] text-white hover:bg-[#A50203] transition-colors flex items-center gap-1.5 shadow-[0_0_20px_rgba(206,3,4,0.4)]"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.a>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 border border-white/15 text-slate-200 flex items-center justify-center cursor-pointer"
              aria-label="Quick Palette"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <a
              href={PORTFOLIO_DATA.personal.socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-code text-[10px] font-semibold uppercase px-2.5 sm:px-3 py-1.5 rounded-full bg-[#CE0304] text-white flex items-center gap-1 whitespace-nowrap"
            >
              <FileText className="w-3 h-3" />
              <span>Resume</span>
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 text-white flex items-center justify-center cursor-pointer border border-white/15"
              aria-label="Toggle Navigation Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden max-w-7xl mx-auto mt-2 bg-[#090A0B]/95 text-white rounded-2xl border border-white/15 shadow-2xl p-4 backdrop-blur-xl space-y-3">
            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-left font-mono-code text-xs font-medium py-2 px-3 rounded-lg cursor-pointer ${
                    activePage === link.id
                      ? 'bg-[#CE0304] text-white font-bold'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-white/10">
              <a
                href={PORTFOLIO_DATA.personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 rounded-lg bg-white/5 border border-white/10 text-xs font-mono-code text-slate-200 hover:border-[#CE0304] flex items-center justify-center gap-2"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PORTFOLIO_DATA.personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 rounded-lg bg-white/5 border border-white/10 text-xs font-mono-code text-slate-200 hover:border-[#CE0304] flex items-center justify-center gap-2"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#CE0304]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Cmd+K QUICK COMMAND PALETTE */}
      <AnimatePresence>
        {paletteOpen && (
          <div
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-24 px-4 overflow-hidden"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              className="w-full max-w-lg bg-[#0B0B0E] border border-white/20 rounded-xl shadow-2xl overflow-hidden text-left"
            >
              <div className="px-4 py-3 border-b border-white/10 flex items-center gap-3">
                <Search className="w-4 h-4 text-[#CE0304]" />
                <input
                  id="quick-palette-search"
                  name="paletteSearch"
                  autoFocus
                  type="text"
                  aria-label="Quick command palette search"
                  value={paletteQuery}
                  onChange={(e) => setPaletteQuery(e.target.value)}
                  placeholder="Jump to section, project, AutoCA APK, or resume..."
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 outline-none font-mono-code"
                />
                <button onClick={() => setPaletteOpen(false)} className="text-xs font-mono-code text-slate-400 hover:text-white cursor-pointer">
                  ESC
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto overscroll-contain divide-y divide-white/5">
                {paletteItems.map((item, idx) =>
                  item.href ? (
                    <a
                      key={idx}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setPaletteOpen(false)}
                      className="px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors text-decoration-none"
                    >
                      <div>
                        <div className="text-xs font-semibold text-white">{item.title}</div>
                        <div className="font-mono-code text-[10px] text-slate-400">{item.subtitle}</div>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-[#CE0304]" />
                    </a>
                  ) : (
                    <button
                      key={idx}
                      onClick={() => {
                        setPaletteOpen(false);
                        item.action?.();
                      }}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors text-left cursor-pointer"
                    >
                      <div>
                        <div className="text-xs font-semibold text-white">{item.title}</div>
                        <div className="font-mono-code text-[10px] text-slate-400">{item.subtitle}</div>
                      </div>
                      <Sparkles className="w-3.5 h-3.5 text-[#CE0304]" />
                    </button>
                  )
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
