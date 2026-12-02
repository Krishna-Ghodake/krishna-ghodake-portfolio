import React, { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  Wrench,
  Layers,
  Cpu,
  ArrowUpRight,
  X,
  Code2,
  Terminal,
  CheckCircle2,
  Zap,
  Database,
  Search,
  Rocket,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CapabilitiesToolkit({ onModalStateChange, onNavigate }) {
  const [selectedCap, setSelectedCap] = useState(null);
  const [activeClusterId, setActiveClusterId] = useState('frontend');
  const [selectedTech, setSelectedTech] = useState('React 19');
  const [activePhase, setActivePhase] = useState('01');
  const [activeDeliverableIdx, setActiveDeliverableIdx] = useState(0);

  const handleOpenModal = (cap) => {
    setSelectedCap(cap);
    setActiveDeliverableIdx(0);
    onModalStateChange?.(true);
  };

  const handleCloseModal = () => {
    setSelectedCap(null);
    onModalStateChange?.(false);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedCap) {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCap]);

  const capabilities = PORTFOLIO_DATA.capabilities || [];
  const toolkit = PORTFOLIO_DATA.toolkit || {};

  const toolkits05 = [
    {
      number: '01',
      id: 'frontend',
      title: 'Frontend & Mobile',
      icon: Code2,
      summary: 'Type-safe React 19 / Next.js SPAs, Expo SDK 57 & Android mobile apps.',
      usedIn: 'AutoCA, Cosmoverse, Aurelia Skyline Dining, Cybersisterhood',
      techs: toolkit.frontend || []
    },
    {
      number: '02',
      id: 'backend',
      title: 'Backend & APIs',
      icon: Terminal,
      summary: 'Node.js, Express REST APIs, Socket.io WebSockets & Deno Edge Functions.',
      usedIn: 'AutoCA (Deno Edge), Real-Time Chat App (Socket.io), Znole APIs',
      techs: toolkit.backend || []
    },
    {
      number: '03',
      id: 'database',
      title: 'Databases & Security',
      icon: Database,
      summary: '3NF PostgreSQL with RLS/JWT multi-tenancy, MySQL, SQLite & Firestore.',
      usedIn: 'AutoCA (3NF Postgres RLS), ICAC–2024 JMS (MySQL), Real-Time Chat (SQLite)',
      techs: toolkit.databases || []
    },
    {
      number: '04',
      id: 'ai',
      title: 'AI, Data & BI',
      icon: Cpu,
      summary: 'Gemini 2.5 Flash OCR, Google AI Studio, Python ML (NumPy/Pandas/KNN) & Power BI.',
      usedIn: 'AutoCA (~2.5s GST OCR), Corizo NHANES ML Capstone, HCL GUVI Speech AI',
      techs: toolkit.ai || []
    },
    {
      number: '05',
      id: 'tools',
      title: 'DevOps & Tooling',
      icon: Wrench,
      summary: 'CI/CD cloud deployments via Vercel, Netlify, EAS CLI, Docker & Postman.',
      usedIn: '5+ Production Deployments (Vercel/Netlify), AutoCA EAS Android APK',
      techs: toolkit.tools || []
    }
  ];

  const processSteps = [
    { num: '01', title: 'SPEC', icon: Search, output: 'API contracts, data constraints & latency targets' },
    { num: '02', title: 'SCHEMA', icon: Layers, output: '3NF normalized SQL tables, RLS policies & JWT scopes' },
    { num: '03', title: 'BUILD', icon: Cpu, output: 'Modular React, Node.js, Expo & Gemini AI pipelines' },
    { num: '04', title: 'TEST', icon: Zap, output: 'Offline sync probes, WebSocket ack checks & profiling' },
    { num: '05', title: 'DEPLOY', icon: Rocket, output: 'Vercel / Netlify CI/CD, Deno Edge & EAS APK releases' }
  ];

  const activeCluster = toolkits05.find((t) => t.id === activeClusterId) || toolkits05[0];
  const currentPhase = processSteps.find((p) => p.num === activePhase) || processSteps[0];

  const handleSelectCluster = (cluster) => {
    setActiveClusterId(cluster.id);
    if (cluster.techs?.length > 0) {
      setSelectedTech(cluster.techs[0]);
    }
  };

  return (
    <section id="workbench" className="py-20 sm:py-24 studio-light-bg text-[#090A0B] relative border-b border-black/15 overflow-hidden">
      <div className="container mx-auto px-5 sm:px-10 max-w-7xl space-y-12 relative z-10">

        {/* THREE-COLOR CAPABILITIES BLOCK (BLACK + BEACH WHITE + RED) */}
        <div className="rounded-3xl bg-[#070709] text-[#F6F5F0] p-6 sm:p-10 md:p-12 shadow-[0_28px_70px_rgba(0,0,0,0.4)] border border-black/15 space-y-8 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full smoky-orb-crimson opacity-55 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#CE0304] via-[#F6F5F0] to-[#CE0304]" />

          <div className="text-center max-w-2xl mx-auto space-y-3 relative z-10">
            <span className="inline-block font-mono-code text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full bg-[#F6F5F0] text-[#060405]">
              003 // CAPABILITIES
            </span>
            <h2 className="font-condensed text-4xl sm:text-6xl text-[#F6F5F0] leading-[0.95]">
              BUILT TO <span className="text-[#CE0304]">ENGINEER</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-medium">
              Web, mobile, APIs, databases, and applied AI.
            </p>
          </div>

          <div className="divide-y divide-white/15 border-t border-b border-white/15 relative z-10">
            {capabilities.map((cap) => (
              <button
                key={cap.id}
                type="button"
                onClick={() => handleOpenModal(cap)}
                className="w-full py-4 sm:py-5 px-2 sm:px-4 flex items-center justify-between gap-4 text-left cursor-pointer group hover:bg-white/[0.04] transition-colors rounded-lg"
              >
                <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                  <span className="font-mono-code text-xs sm:text-sm font-bold px-2.5 py-0.5 rounded bg-[#CE0304] text-white flex-shrink-0">
                    {cap.number}
                  </span>
                  <div className="min-w-0">
                    <div className="font-condensed text-2xl sm:text-3xl md:text-4xl text-[#F6F5F0] tracking-wide group-hover:text-[#CE0304] group-hover:translate-x-1 transition-all">
                      {cap.title}
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-1 pt-0.5 hidden sm:block">
                      {cap.tagline}
                    </p>
                  </div>
                </div>

                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#F6F5F0] text-[#060405] group-hover:bg-[#CE0304] group-hover:text-white flex items-center justify-center flex-shrink-0 transition-all shadow-md">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* INTERACTIVE 5-LAYER STACK MATRIX (THREE-COLOR ARCHITECTURAL MIXER) */}
        <div className="bg-[#060405] text-[#F6F5F0] rounded-2xl border border-black p-4 sm:p-8 space-y-5 sm:space-y-6 text-left shadow-xl relative overflow-hidden">
          <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full smoky-orb-crimson pointer-events-none" />
          <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full smoky-orb-cyan pointer-events-none" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
            <div className="index-tick text-[#F6F5F0]">INTERACTIVE STACK MATRIX</div>
            <span className="font-mono-code text-[11px] font-semibold px-3 py-1 rounded bg-[#F6F5F0] text-[#060405]">
              Five-layer system architecture
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-[#F6F5F0] text-[#060405] rounded-xl p-3 space-y-2 border border-black/15">
              {toolkits05.map((cluster) => {
                const IconComp = cluster.icon;
                const isSelected = cluster.id === activeClusterId;
                return (
                  <button
                    key={cluster.id}
                    onClick={() => handleSelectCluster(cluster)}
                    className={`w-full p-3.5 rounded-lg border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#CE0304] border-[#CE0304] text-white shadow-[0_10px_24px_rgba(206,3,4,0.35)]'
                        : 'bg-white border-black/10 text-[#060405] hover:border-[#CE0304]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded flex items-center justify-center border bg-[#060405] text-[#F6F5F0] border-[#060405]">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <div className={`font-mono-code text-[10px] font-bold ${isSelected ? 'text-white/85' : 'text-[#CE0304]'}`}>
                          LAYER {cluster.number}
                        </div>
                        <div className="font-display text-sm font-bold">{cluster.title}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-[#0B0B0E]/95 backdrop-blur-md border border-white/15 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-xs font-bold text-[#F6F5F0] uppercase">
                    LAYER {activeCluster.number} // <span className="text-[#CE0304]">{activeCluster.title}</span>
                  </span>
                  <span className="font-mono-code text-[10px] font-bold text-[#060405] bg-[#F6F5F0] px-2.5 py-0.5 rounded">
                    {activeCluster.techs.length} MODULES
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeCluster.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {activeCluster.techs.map((tech) => {
                    const isTechActive = selectedTech === tech;
                    return (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => setSelectedTech(tech)}
                        className={`font-mono-code text-xs font-medium px-3 py-1.5 rounded border cursor-pointer transition-all ${
                          isTechActive
                            ? 'bg-[#F6F5F0] text-[#060405] border-[#F6F5F0] font-bold shadow-[0_0_16px_rgba(246,245,240,0.3)]'
                            : 'bg-black text-slate-200 border-white/15 hover:border-[#CE0304]'
                        }`}
                      >
                        {tech}
                      </button>
                    );
                  })}
                </div>

                {/* Live Production Proof Strip for Selected Layer & Tech */}
                <div className="mt-3 p-3 rounded bg-black border border-white/15 flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
                  <span className="text-slate-300">
                    <span className="text-[#CE0304] font-bold">{selectedTech}:</span> Shipped in {activeCluster.usedIn}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate?.('projects')}
                    className="text-[#F6F5F0] hover:text-[#CE0304] font-semibold cursor-pointer bg-transparent border-none transition-colors"
                  >
                    View Projects →
                  </button>
                </div>
              </div>

              {/* Interactive 5-Step Lifecycle */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {processSteps.map((step, sIdx) => {
                    const StepIcon = step.icon;
                    const isPhaseActive = activePhase === step.num;
                    return (
                      <button
                        key={step.num}
                        type="button"
                        onClick={() => setActivePhase(step.num)}
                        className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all space-y-1 ${
                          sIdx === processSteps.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                        } ${
                          isPhaseActive
                            ? 'bg-[#CE0304] border-[#CE0304] text-white shadow-[0_0_16px_rgba(206,3,4,0.45)]'
                            : 'bg-black/70 border-white/10 text-slate-300 hover:border-[#F6F5F0]/40'
                        }`}
                      >
                        <div className={`flex items-center justify-between font-mono-code text-[10px] font-bold ${isPhaseActive ? 'text-white' : 'text-[#CE0304]'}`}>
                          <span>{step.num}</span>
                          <StepIcon className="w-3 h-3" />
                        </div>
                        <div className="font-mono-code text-[11px] font-bold">{step.title}</div>
                      </button>
                    );
                  })}
                </div>
                <div className="font-mono-code text-[11px] text-[#060405] bg-[#F6F5F0] px-3 py-2 rounded font-semibold">
                  <span className="text-[#CE0304] font-bold">{currentPhase.num}. {currentPhase.title} OUTPUT:</span>{' '}
                  {currentPhase.output}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* SCROLL-LOCKED CAPABILITY SPEC MODAL */}
      <AnimatePresence>
        {selectedCap && (
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-start sm:items-center justify-center p-2 sm:p-6 overflow-y-auto cursor-pointer"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0B0C10] w-full max-w-2xl max-h-[92vh] overflow-y-auto overscroll-contain rounded-2xl border border-white/20 px-4 sm:px-8 pb-6 sm:pb-8 pt-0 shadow-[0_30px_90px_rgba(0,0,0,0.9)] relative text-left space-y-5 text-slate-100 cursor-default my-auto"
            >
              <div className="sticky top-0 z-30 bg-[#0B0C10]/95 backdrop-blur-xl -mx-4 sm:-mx-8 px-4 sm:px-8 pt-4 sm:pt-5 pb-3 border-b border-white/10 space-y-2">
                <div className="h-[2px] -mx-4 sm:-mx-8 -mt-4 sm:-mt-5 mb-2 bg-gradient-to-r from-[#CE0304] via-[#F6F5F0] to-transparent" />
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-code text-xs font-bold text-white bg-[#CE0304] px-3 py-1 rounded uppercase shadow-[0_0_16px_rgba(206,3,4,0.45)]">
                    CAPABILITY {selectedCap.number} • {selectedCap.category}
                  </span>
                  <button
                    onClick={handleCloseModal}
                    className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-[#CE0304] flex items-center justify-center cursor-pointer flex-shrink-0 transition-colors"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="space-y-3 border-b border-white/10 pb-4">
                <h3 className="font-condensed text-3xl sm:text-4xl text-white">
                  {selectedCap.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{selectedCap.tagline}</p>

                {selectedCap.hashtags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedCap.hashtags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-code text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F6F5F0] text-[#060405]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {selectedCap.technicalExecution && (
                <div className="p-4 rounded-xl bg-[#050507] border border-white/15 space-y-1.5">
                  <span className="font-mono-code text-[11px] font-bold text-[#CE0304] uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>TECHNICAL EXECUTION</span>
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {selectedCap.technicalExecution}
                  </p>
                </div>
              )}

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-mono-code text-xs font-bold uppercase text-slate-300">
                    Engineering Deliverables
                  </h4>
                  <span className="font-mono-code text-[10px] text-[#F6F5F0]">
                    {(selectedCap.deliverables || []).length} VERIFIED MODULES
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(selectedCap.deliverables || []).map((detail, idx) => {
                    const isPicked = activeDeliverableIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveDeliverableIdx(idx)}
                        className={`p-3 rounded-xl border text-xs flex items-center gap-2.5 text-left cursor-pointer transition-all ${
                          isPicked
                            ? 'bg-[#F6F5F0] border-[#F6F5F0] text-[#060405] font-semibold shadow-md'
                            : 'bg-white/[0.03] border-white/10 text-slate-200 hover:border-[#CE0304]'
                        }`}
                      >
                        <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${isPicked ? 'text-[#CE0304]' : 'text-[#F6F5F0]'}`} />
                        <span>{detail}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedCap.caseStudy && (
                <div className="p-4 rounded-xl bg-[#050507] border border-[#CE0304]/45 flex flex-wrap items-center justify-between gap-3 font-mono-code text-xs text-slate-200">
                  <div>
                    <span className="text-[#CE0304] font-bold">PRODUCTION PROOF: </span>
                    <span>{selectedCap.caseStudy}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      handleCloseModal();
                      onNavigate?.('projects');
                    }}
                    className="btn-crimson py-1.5 px-3 text-[11px]"
                  >
                    <span>Explore Systems</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
