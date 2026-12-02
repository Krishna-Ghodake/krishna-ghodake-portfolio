import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Briefcase,
  Cpu,
  Rocket,
  CheckCircle2,
  MapPin,
  Award,
  X,
  ExternalLink,
  FileCheck,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  ArrowUpRight
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Story({ onModalStateChange, onNavigate }) {
  const [currentPage, setCurrentPage] = useState(0);
  const [showCorizoCertificates, setShowCorizoCertificates] = useState(false);
  const [activeCertTab, setActiveCertTab] = useState('training');

  const chapters = PORTFOLIO_DATA.storyChapters || [];
  const totalPages = chapters.length;
  const currentChapter = chapters[currentPage] || chapters[0];
  const skillBadges = PORTFOLIO_DATA.skillBadges || [];
  const [selectedSkill, setSelectedSkill] = useState(skillBadges[0] || null);

  const handleToggleModal = (open) => {
    setShowCorizoCertificates(open);
    onModalStateChange?.(open);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && showCorizoCertificates) {
        handleToggleModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showCorizoCertificates]);

  const jumpToSection = (selector) => {
    const routeMap = {
      '#work': 'projects',
      '#lab': 'research',
      '#certs': 'certs',
      '#workbench': 'stack',
      '#contact': 'contact',
    };
    const route = routeMap[selector];
    if (route && onNavigate) {
      onNavigate(route);
      return;
    }
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="story" className="relative studio-light-bg text-[#090A0B] border-b border-black/15 overflow-hidden py-12 sm:py-24">
      <div className="container mx-auto px-4 sm:px-8 lg:px-10 max-w-7xl space-y-10 sm:space-y-14 relative z-10">

        {/* Editorial Split Two-Tone Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-black/15 pb-8">
          <div className="lg:col-span-8 space-y-3 text-left">
            <div className="index-tick text-[#090A0B]">001 // ABOUT &amp; DOSSIER</div>
            <h2 className="font-condensed text-4xl sm:text-6xl md:text-[4.2rem] leading-[0.94] tracking-tight">
              <span className="text-[#657074]">ENGINEERING FOCUS IS SIMPLE</span>{' '}
              <span className="text-[#090A0B]">BUILT TO SCALE.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 text-left lg:text-right">
            <p className="text-sm text-[#657074] leading-relaxed">
              Click any metric tile, skill badge, or dossier module below to explore live proof across academics, production apps, and AI research.
            </p>
          </div>
        </div>

        {/* Interactive Asymmetric Bento Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-left">
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              onClick={() => setCurrentPage(1)}
              className="bg-[#ECEAE3] hover:bg-white border border-black/10 hover:border-[#CE0304] rounded-xl p-4 sm:p-6 flex flex-col justify-between min-h-[130px] sm:min-h-[165px] text-left cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-mono-code text-[10px] sm:text-[11px] uppercase font-semibold text-[#657074]">
                  B.Sc. Computer Science
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#657074] group-hover:text-[#CE0304]" />
              </div>
              <div>
                <div className="font-condensed text-4xl sm:text-5xl text-[#090A0B]">9.00</div>
                <div className="font-mono-code text-xs text-[#657074] pt-1">Cumulative SGPA • View Academics</div>
              </div>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              onClick={() => jumpToSection('#work')}
              className="bg-[#ECEAE3] hover:bg-white border border-black/10 hover:border-[#CE0304] rounded-xl p-6 flex flex-col justify-between min-h-[165px] text-left cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-mono-code text-[11px] uppercase font-semibold text-[#657074]">
                  Production Releases
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#657074] group-hover:text-[#CE0304]" />
              </div>
              <div>
                <div className="font-condensed text-5xl text-[#CE0304]">6+</div>
                <div className="font-mono-code text-xs text-[#657074] pt-1">Deployed Apps • Open Showcase</div>
              </div>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              onClick={() => jumpToSection('#work')}
              className="col-span-2 sm:col-span-1 bg-[#ECEAE3] hover:bg-white border border-black/10 hover:border-[#CE0304] rounded-xl p-4 sm:p-6 flex flex-col justify-between min-h-[120px] sm:min-h-[165px] text-left cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-mono-code text-[10px] sm:text-[11px] uppercase font-semibold text-[#657074]">
                  Gemini 2.5 OCR Speed
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#657074] group-hover:text-[#CE0304]" />
              </div>
              <div>
                <div className="font-condensed text-4xl sm:text-5xl text-[#090A0B]">~2.5s</div>
                <div className="font-mono-code text-xs text-[#657074] pt-1">15+ GST Fields in AutoCA</div>
              </div>
            </motion.button>

            {/* Interactive Smoky Skill Badges Strip */}
            <div className="col-span-2 sm:col-span-3 bg-[#090A0B] text-white rounded-xl p-4 sm:p-6 border border-black relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full smoky-orb-crimson pointer-events-none" />
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-slate-300">
                  CLICK ANY SKILL TO INSPECT DEPLOYMENTS
                </span>
                <span className="font-mono-code text-[11px] text-[#CE0304] font-semibold">
                  INTERACTIVE SKILL GRAPH
                </span>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-2.5 pt-4">
                {skillBadges.map((badge) => {
                  const isActive = selectedSkill?.label === badge.label;
                  return (
                    <button
                      key={badge.label}
                      type="button"
                      onClick={() => setSelectedSkill(badge)}
                      style={{
                        backgroundColor: badge.bg,
                        color: badge.text,
                        transform: isActive ? 'rotate(0deg) scale(1.06)' : `rotate(${badge.rotate})`
                      }}
                      className={`font-mono-code text-xs font-semibold px-3.5 py-2 rounded-full border cursor-pointer transition-all ${isActive ? 'ring-2 ring-[#CE0304] border-white shadow-lg' : 'border-white/20 hover:rotate-0 hover:scale-105'
                        }`}
                    >
                      {badge.label}
                    </button>
                  );
                })}
              </div>

              {selectedSkill && (
                <div className="relative z-10 mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono-code text-xs">
                  <span className="text-slate-400">
                    DEPLOYED IN:{' '}
                    <span className="text-white font-semibold">
                      {(selectedSkill.usedIn || []).join(' • ')}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => jumpToSection('#work')}
                    className="text-[#F6F5F0] hover:text-[#CE0304] cursor-pointer"
                  >
                    Inspect Projects →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Highlight Tile — Matte Black + Crimson + Beach White */}
          <motion.div
            whileHover={{ y: -4 }}
            className="md:col-span-4 bg-[#060405] text-[#F6F5F0] rounded-xl p-6 flex flex-col justify-between border border-black/15 min-h-[260px] relative overflow-hidden"
          >
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full smoky-orb-crimson pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between font-mono-code text-[11px] text-slate-300">
              <span>PEER-REVIEWED RESEARCH</span>
              <span className="w-2 h-2 rounded-full bg-[#CE0304]" />
            </div>

            <div className="relative z-10 space-y-2 py-4">
              <div className="font-condensed text-5xl sm:text-6xl text-[#F6F5F0] leading-none">
                ICAC–2024
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Published conference paper at Bharathiar University on 3-Tier Desktop Software Engineering (Python Tkinter &amp; MySQL).
              </p>
            </div>

            <div className="relative z-10 pt-3 border-t border-white/15 flex items-center justify-between font-mono-code text-[11px]">
              <button
                type="button"
                onClick={() => jumpToSection('#lab')}
                className="text-[#F6F5F0] hover:text-[#CE0304] cursor-pointer"
              >
                READ RESEARCH →
              </button>
              <button
                type="button"
                onClick={() => jumpToSection('#certs')}
                className="text-white hover:text-[#CE0304] underline cursor-pointer bg-transparent border-none"
              >
                10 CREDENTIALS →
              </button>
            </div>
          </motion.div>
        </div>

        {/* Interactive 5-Module Engineering Dossier */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2 border-b border-black/15 pb-4">
            {chapters.map((chap, idx) => {
              const isActive = idx === currentPage;
              return (
                <button
                  key={chap.id}
                  onClick={() => setCurrentPage(idx)}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-mono-code text-[11px] sm:text-xs font-semibold transition-all border cursor-pointer flex items-center gap-1.5 sm:gap-2 ${isActive
                    ? 'bg-[#090A0B] text-white border-[#090A0B]'
                    : 'bg-white/80 text-[#090A0B] border-black/15 hover:border-[#CE0304]'
                    }`}
                >
                  <span className={isActive ? 'text-[#CE0304]' : 'text-[#657074]'}>{chap.chapterNumber}</span>
                  <span>{chap.id.toUpperCase()}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="bg-white border border-black/15 rounded-xl p-4 sm:p-9 space-y-5 sm:space-y-6 text-left shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-code text-xs font-bold text-white bg-[#090A0B] px-3 py-1 rounded">
                    0{currentPage + 1} / 0{totalPages}
                  </span>
                  <span className="font-mono-code text-xs text-[#657074]">
                    {currentChapter.subtitle}
                  </span>
                </div>
                <span className="font-mono-code text-xs font-semibold text-[#CE0304]">
                  {currentChapter.badge}
                </span>
              </div>

              <div className="space-y-5">
                {currentPage === 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 font-mono-code text-xs text-[#657074]">
                      <MapPin className="w-3.5 h-3.5 text-[#CE0304]" />
                      <span>Nashik, Maharashtra, India</span>
                    </div>
                    <h3 className="font-condensed text-3xl sm:text-4xl text-[#090A0B]">
                      {currentChapter.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#3d4447] leading-relaxed">
                      {currentChapter.content}
                    </p>
                    <div className="p-4 rounded-lg bg-[#F6F5F0] border-l-2 border-[#CE0304] font-mono-code text-xs sm:text-sm text-[#090A0B]">
                      &quot;{currentChapter.quote}&quot;
                    </div>
                  </div>
                )}

                {currentPage === 1 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 font-mono-code text-xs text-[#CE0304] font-semibold">
                      <GraduationCap className="w-4 h-4" />
                      <span>ACADEMIC FOUNDATION</span>
                    </div>
                    <h3 className="font-condensed text-3xl sm:text-4xl text-[#090A0B]">
                      {currentChapter.title}
                    </h3>
                    <div className="p-5 rounded-lg bg-[#F6F5F0] border border-black/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <h4 className="font-display text-lg font-bold text-[#090A0B]">{currentChapter.degree}</h4>
                        <p className="text-xs sm:text-sm text-[#3d4447]">{currentChapter.college}</p>
                        <p className="font-mono-code text-xs text-[#657074]">{currentChapter.status}</p>
                      </div>
                      <span className="font-mono-code text-xs font-bold text-white bg-[#090A0B] px-3.5 py-1.5 rounded self-start sm:self-center">
                        {currentChapter.sgpa}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <span className="font-mono-code text-[11px] uppercase text-[#657074] font-bold">Core Coursework</span>
                        <div className="flex flex-wrap gap-1.5">
                          {currentChapter.keyAreas?.map((area) => (
                            <span key={area} className="font-mono-code text-[11px] px-2.5 py-1 rounded bg-[#F6F5F0] border border-black/15 text-[#090A0B]">
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <span className="font-mono-code text-[11px] uppercase text-[#657074] font-bold">Applied Engineering</span>
                        <div className="flex flex-wrap gap-1.5">
                          {currentChapter.learningBeyond?.map((item) => (
                            <span key={item} className="font-mono-code text-[11px] px-2.5 py-1 rounded bg-[#090A0B] text-white flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-[#CE0304]" />
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {currentPage === 2 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 font-mono-code text-xs text-[#CE0304] font-semibold">
                      <Briefcase className="w-4 h-4" />
                      <span>WORK EXPERIENCE &amp; INTERNSHIPS</span>
                    </div>
                    <h3 className="font-condensed text-3xl sm:text-4xl text-[#090A0B]">
                      {currentChapter.title}
                    </h3>

                    <div className="space-y-3">
                      <div className="p-4 rounded-lg bg-[#F6F5F0] border border-black/15 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-base font-bold text-[#090A0B]">
                            1. Freelance Full-Stack Developer — Znole &amp; Commercial Clients
                          </h4>
                          <span className="font-mono-code text-[11px] text-[#CE0304] font-semibold">2026 – Present · Remote</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#3d4447]">
                          Engineered responsive full-stack web applications using React, Next.js, TypeScript, and Node.js; delivered 5+ live production deployments via Vercel &amp; Netlify with CI/CD pipelines and sub-second load times.
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {['React, Next.js & TypeScript', 'RESTful APIs & Node.js', '5+ Live Deployments', 'CI/CD Pipelines'].map((b) => (
                            <span key={b} className="font-mono-code text-[10px] px-2 py-0.5 rounded bg-white border border-black/15 text-[#090A0B]">
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 rounded-lg bg-[#F6F5F0] border border-black/15 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-base font-bold text-[#090A0B]">
                            2. Data Science Intern — Corizo Edutech
                          </h4>
                          <span className="font-mono-code text-[11px] text-[#090A0B] font-semibold">2024 (3 Months) · Remote</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#3d4447]">
                          Applied Python, NumPy, Pandas, Linear Regression, KNN, and Statistical &amp; Exploratory Data Analysis to build ML models; executed the NHANES health dataset capstone generating correlation heatmaps in Google Colab.
                        </p>
                        <button
                          onClick={() => handleToggleModal(true)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#090A0B] text-white hover:bg-[#CE0304] font-mono-code text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer text-left max-w-full"
                        >
                          <Award className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">INSPECT CORIZO CERTIFICATES</span>
                        </button>
                      </div>

                      <div className="p-4 rounded-lg bg-[#F6F5F0] border border-black/15 space-y-1">
                        <h4 className="font-display text-base font-bold text-[#090A0B]">
                          3. Independent Full-Stack &amp; AI Systems
                        </h4>
                        <p className="text-xs sm:text-sm text-[#3d4447]">
                          Built AutoCA (React Native + Supabase PostgreSQL + Gemini 2.5 Flash), Real-Time Chat App (Socket.io + Express + SQLite), Cybersisterhood, GearLink, Cosmoverse, and Aurelia Skyline Dining.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {currentPage === 3 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 font-mono-code text-xs text-[#CE0304] font-semibold">
                      <Cpu className="w-4 h-4" />
                      <span>CORE ENGINEERING MATRIX</span>
                    </div>
                    <h3 className="font-condensed text-3xl sm:text-4xl text-[#090A0B]">
                      {currentChapter.title}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentChapter.categories?.map((cat, idx) => (
                        <div key={cat.name} className="p-4 rounded-lg bg-[#F6F5F0] border border-black/15 space-y-1">
                          <span className="font-mono-code text-[11px] font-bold text-[#CE0304] uppercase">
                            0{idx + 1}. {cat.name}
                          </span>
                          <p className="font-mono-code text-xs text-[#090A0B] leading-relaxed">{cat.items}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {currentPage === 4 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 font-mono-code text-xs text-[#CE0304] font-semibold">
                      <Rocket className="w-4 h-4" />
                      <span>CORE ENGINEERING PRINCIPLES</span>
                    </div>
                    <h3 className="font-condensed text-3xl sm:text-4xl text-[#090A0B]">
                      {currentChapter.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#3d4447] leading-relaxed">
                      {currentChapter.content}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono-code text-xs">
                      {[
                        'End-to-End Full-Stack Web & Mobile Apps',
                        'Sub-Second CI/CD & Production Delivery',
                        'LLM Entity Extraction & ML Pipelines',
                        'Multi-Tenant 3NF Databases & Cloud APIs'
                      ].map((point) => (
                        <div key={point} className="p-3 rounded-lg bg-[#F6F5F0] border border-black/15 flex items-center gap-2 text-[#090A0B]">
                          <UserCheck className="w-4 h-4 text-[#CE0304] flex-shrink-0" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-black/10 pt-4">
                <span className="font-mono-code text-xs text-[#657074]">
                  MODULE 0{currentPage + 1} OF 0{totalPages}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1))}
                    className="px-3 py-1.5 rounded border border-black/20 text-[#090A0B] hover:border-[#CE0304] font-mono-code text-xs font-semibold cursor-pointer flex items-center gap-1"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>PREV</span>
                  </button>
                  <button
                    onClick={() => setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0))}
                    className="px-3 py-1.5 rounded bg-[#090A0B] text-white hover:bg-[#CE0304] font-mono-code text-xs font-semibold cursor-pointer flex items-center gap-1"
                  >
                    <span>NEXT</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* SCROLL-LOCKED CATCHY CORIZO CERTIFICATES MODAL */}
      <AnimatePresence>
        {showCorizoCertificates && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-[9999] flex items-start sm:items-center justify-center p-2 sm:p-6 overflow-y-auto"
            onClick={() => handleToggleModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[92vh] overflow-y-auto overscroll-contain bg-[#0B0C10] rounded-2xl border border-white/20 px-4 sm:px-7 pb-6 pt-0 space-y-4 text-left text-white shadow-[0_30px_90px_rgba(0,0,0,0.9)] my-auto"
            >
              <div className="sticky top-0 z-30 bg-[#0B0C10]/95 backdrop-blur-xl -mx-4 sm:-mx-7 px-4 sm:px-7 pt-4 pb-3 border-b border-white/10 space-y-2">
                <div className="h-[2px] -mx-4 sm:-mx-7 -mt-4 mb-2 bg-gradient-to-r from-[#CE0304] via-[#F6F5F0] to-transparent" />
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-code text-[10px] font-bold uppercase text-white bg-[#CE0304] px-2.5 py-0.5 rounded shadow-[0_0_12px_rgba(206,3,4,0.5)]">
                        CORIZO EDUTECH • VERIFIED
                      </span>
                      <a
                        href={
                          activeCertTab === 'training'
                            ? 'https://credentials.corizo.in/credential/a641323c-9d2a-4e06-8caa-3179b23cdf15'
                            : 'https://credentials.corizo.in/credential/11dfcb59-9d88-4e87-9406-45ace6304138?view=recipient'
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono-code text-[11px] text-[#F6F5F0] hover:text-[#CE0304] flex items-center gap-1 underline"
                      >
                        <span>Credential ID: {activeCertTab === 'training' ? 'CRZ153975' : 'CRZ058253'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <h3 className="font-condensed text-2xl sm:text-3xl text-white">
                      DATA SCIENCE &amp; ML INTERNSHIP CREDENTIALS
                    </h3>
                  </div>

                  <button
                    onClick={() => handleToggleModal(false)}
                    className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-[#CE0304] flex items-center justify-center cursor-pointer flex-shrink-0 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono-code text-[11px]">
                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-slate-300">
                  <span className="text-[#F6F5F0] font-bold block">DURATION</span>
                  <span>3 Months Remote</span>
                </div>
                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-slate-300">
                  <span className="text-[#CE0304] font-bold block">STACK</span>
                  <span>Python • NumPy • Pandas • KNN</span>
                </div>
                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-slate-300">
                  <span className="text-[#F6F5F0] font-bold block">CAPSTONE</span>
                  <span>NHANES Health Analytics</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
                <button
                  onClick={() => setActiveCertTab('training')}
                  className={`px-3.5 py-2 rounded-lg font-mono-code text-xs font-bold border cursor-pointer flex items-center gap-1.5 transition-all ${activeCertTab === 'training'
                    ? 'bg-[#CE0304] text-white border-[#CE0304] shadow-[0_0_16px_rgba(206,3,4,0.45)]'
                    : 'bg-white/5 text-slate-300 border-white/15 hover:text-white'
                    }`}
                >
                  <FileCheck className="w-4 h-4" />
                  <span>1. TRAINING &amp; CAPSTONE</span>
                </button>

                <button
                  onClick={() => setActiveCertTab('internship')}
                  className={`px-3.5 py-2 rounded-lg font-mono-code text-xs font-bold border cursor-pointer flex items-center gap-1.5 transition-all ${activeCertTab === 'internship'
                    ? 'bg-[#CE0304] text-white border-[#CE0304] shadow-[0_0_16px_rgba(206,3,4,0.45)]'
                    : 'bg-white/5 text-slate-300 border-white/15 hover:text-white'
                    }`}
                >
                  <Award className="w-4 h-4" />
                  <span>2. INTERNSHIP CERTIFICATE</span>
                </button>
              </div>

              <div className="bg-[#030305] border border-white/15 rounded-xl p-3">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeCertTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    src={activeCertTab === 'training' ? '/corizo-training-certificate.png' : '/corizo-internship-certificate.png'}
                    alt="Corizo Data Science Certificate"
                    className="w-full h-auto rounded-lg object-contain max-h-[50vh] mx-auto"
                  />
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
