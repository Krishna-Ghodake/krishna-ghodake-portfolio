import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUpRight, FileText, Cpu, Layers, Database, Sparkles } from 'lucide-react';

const FOCUS_MODES = {
  fullstack: {
    id: 'fullstack',
    label: 'FULL-STACK',
    badge: 'WEB + APIS',
    headline: 'REACT 19 • NODE.JS • EXPRESS',
    detail: 'Type-safe React/Next.js frontends backed by RESTful APIs, WebSockets & Vercel CI/CD.',
    metric: '6+ DEPLOYED',
    nodes: ['React 19', 'Next.js', 'Node.js', 'TypeScript']
  },
  mobile: {
    id: 'mobile',
    label: 'MOBILE + AI',
    badge: 'AUTOCA',
    headline: 'REACT NATIVE • GEMINI 2.5 FLASH',
    detail: 'Offline-first Expo SDK 57 Android/iOS builds extracting 15+ GST entities in ~2.5s.',
    metric: '~2.5s OCR',
    nodes: ['Expo SDK 57', 'Gemini AI', 'Deno Edge', 'Tally XML']
  },
  data: {
    id: 'data',
    label: 'DB + ML',
    badge: 'DATABASE + ML',
    headline: '3NF POSTGRESQL • PYTHON ML',
    detail: 'Multi-tenant RLS database schemas paired with NumPy, Pandas, KNN & statistical analysis.',
    metric: '9.00 SGPA',
    nodes: ['PostgreSQL', 'MySQL', 'Python ML', 'Power BI']
  }
};

export default function Hero({ preloaderComplete = true, onNavigate }) {
  const [activeMode, setActiveMode] = useState('fullstack');
  const [activeSatellite, setActiveSatellite] = useState('React 19');
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const mouseRef = useRef({ x: -999, y: -999, active: false });

  // 3D smooth spring tilt for interactive smoky centerpiece
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [10, -10]), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-10, 10]), { stiffness: 180, damping: 22 });

  const currentMode = FOCUS_MODES[activeMode];

  // Real-time interactive smoky particle constellation canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      if (!stageRef.current) return;
      canvas.width = stageRef.current.clientWidth;
      canvas.height = stageRef.current.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random() * (canvas.width || 500),
      y: Math.random() * (canvas.height || 460),
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 2 + 1.2,
      crimson: i % 3 === 0
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        if (mouseRef.current.active) {
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            p.x += (dx / dist) * 0.65;
            p.y += (dy / dist) * 0.65;
          }
        }

        // Draw connecting edges
        for (let j = idx + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 95) {
            ctx.beginPath();
            ctx.strokeStyle = p.crimson
              ? `rgba(206, 3, 4, ${(1 - d / 95) * 0.42})`
              : `rgba(246, 245, 240, ${(1 - d / 95) * 0.2})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.crimson ? 'rgba(206, 3, 4, 0.9)' : 'rgba(246, 245, 240, 0.72)';
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleStageMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx);
    rawY.set(ny);
    mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
  };

  const handleStageMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    mouseRef.current.active = false;
  };

  return (
    <section id="hero" className="relative pt-20 sm:pt-24 pb-0 overflow-hidden studio-light-bg">
      <div className="container mx-auto px-4 sm:px-8 lg:px-10 max-w-7xl py-6 sm:py-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">

          {/* LEFT ARCHITECTURAL EDITORIAL SPLIT */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 sm:space-y-8 text-left border-b lg:border-b-0 lg:border-r border-black/15 pb-6 lg:pb-0 lg:pr-10">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-black/15 pb-3">
                <span className="index-tick text-[#090A0B]">000 // SYSTEM ARCHITECT</span>
                <span className="font-mono-code text-[11px] font-semibold text-[#CE0304]">2026</span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={preloaderComplete ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45 }}
                className="font-condensed text-[2.8rem] xs:text-[3.4rem] sm:text-[4.5rem] xl:text-[5.8rem] leading-[0.88] text-[#090A0B]"
              >
                FULL-STACK{' '}
                <span className="text-[#CE0304]">AI</span>
                <br />
                DEVELOPER.
              </motion.h1>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-3 border-t border-black/15">
                <div className="sm:col-span-5 sm:border-r border-black/15 sm:pr-4 flex flex-col justify-between">
                  <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#657074]">
                    CORE DOMAINS
                  </span>
                  <span className="font-condensed text-3xl text-[#CE0304] pt-2">
                    06 APPS
                  </span>
                </div>

                <div className="sm:col-span-7 space-y-1 font-mono-code text-xs font-medium text-[#090A0B]">
                  <div>01. React 19, Next.js &amp; TypeScript</div>
                  <div>02. Node.js, Express &amp; Socket.io</div>
                  <div>03. 3NF PostgreSQL, MySQL &amp; RLS</div>
                  <div>04. React Native &amp; Gemini 2.5 AI</div>
                </div>
              </div>
            </div>

            <div className="space-y-5 pt-2">
              <p className="text-sm sm:text-base text-[#3d4447] leading-relaxed max-w-xl">
                {PORTFOLIO_DATA.personal.tagline}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/15">
                <div className="flex items-center gap-3 pt-2">
                  {/* Monogram badge — no personal photo */}
                  <div className="relative flex-shrink-0">
                    <div className="w-11 h-11 rounded-full bg-[#060405] border border-[#CE0304]/60 flex items-center justify-center shadow-[0_0_12px_rgba(206,3,4,0.35)]">
                      <span className="font-display text-sm font-black text-[#F6F5F0] tracking-tight select-none">KG</span>
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#F6F5F0] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping absolute opacity-70" />
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-[#090A0B]">
                      Krishna Deepak Ghodake
                    </div>
                    <div className="font-mono-code text-[11px] text-[#657074]">
                      B.Sc. CS · 9.00 SGPA · Full-Stack Developer
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate?.('projects')}
                    className="btn-crimson cursor-pointer border-none"
                  >
                    <span>Explore Works</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <a
                    href={PORTFOLIO_DATA.personal.socials.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-architectural-light"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Resume</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT UNIQUE INTERACTIVE SMOKY 3D CONSTELLATION & MAGNETIC STAGE */}
          <div className="lg:col-span-6 flex flex-col">
            <div
              ref={stageRef}
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              className="relative rounded-2xl bg-[#060405] text-white border border-black overflow-hidden min-h-[360px] sm:min-h-[460px] p-4 sm:p-7 flex flex-col justify-between shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] select-none"
            >
              {/* Volumetric Smoky Aura Blobs */}
              <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full smoky-orb-crimson pointer-events-none" />
              <div className="absolute -bottom-20 -right-12 w-80 h-80 rounded-full smoky-orb-cyan pointer-events-none" />

              {/* Real-Time Interactive Particle Mesh Canvas */}
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

              {/* Top Interactive Mode Switcher Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {Object.values(FOCUS_MODES).map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => {
                        setActiveMode(mode.id);
                        setActiveSatellite(mode.nodes[0]);
                      }}
                      className={`font-mono-code text-[10px] font-bold px-3 py-1.5 rounded-full border cursor-pointer transition-all ${
                        activeMode === mode.id
                          ? 'bg-[#CE0304] text-white border-[#CE0304] shadow-[0_0_16px_rgba(206,3,4,0.6)]'
                          : 'bg-white/5 text-slate-300 border-white/15 hover:text-white'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono-code text-[10px] text-[#F6F5F0] font-semibold">
                  B.SC. CS • 9.00 SGPA
                </span>
              </div>

              {/* Center 3D Tilt + Draggable Engineering Core Card */}
              <div className="relative z-10 my-auto py-4 flex items-center justify-center [perspective:1000px]">
                <motion.div
                  drag
                  dragSnapToOrigin={true}
                  dragElastic={0.35}
                  dragTransition={{ bounceStiffness: 350, bounceDamping: 22 }}
                  style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                  whileHover={{ scale: 1.02 }}
                  whileDrag={{ scale: 1.05, cursor: 'grabbing' }}
                  className="w-full max-w-md bg-[#0C0B0F]/90 backdrop-blur-xl border border-white/20 rounded-2xl p-5 sm:p-6 shadow-[0_25px_50px_rgba(0,0,0,0.75)] cursor-grab active:cursor-grabbing relative overflow-hidden"
                >
                  {/* Smoky Inner Rim Highlight (Red & Beach White) */}
                  <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-[#CE0304]/30 via-transparent to-[#F6F5F0]/15 pointer-events-none" />

                  <div className="relative z-10 space-y-4 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-[10px] font-bold px-2.5 py-1 rounded bg-[#CE0304] text-white">
                        {currentMode.badge}
                      </span>
                      <span className="font-condensed text-2xl text-[#F6F5F0]">
                        {currentMode.metric}
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5">
                      {/* Identity block: initials + live stats — no personal photo */}
                      <div className="relative flex-shrink-0">
                        <div className="absolute -inset-1.5 rounded-xl bg-gradient-to-tr from-[#CE0304] to-[#F6F5F0] opacity-40 blur-sm" />
                        <div className="relative w-14 h-14 rounded-xl bg-[#0C0B0F] border border-[#CE0304]/60 flex flex-col items-center justify-center gap-0.5">
                          <span className="font-display text-base font-black text-[#F6F5F0] leading-none">KG</span>
                          <span className="font-mono-code text-[8px] text-[#CE0304] font-bold tracking-widest uppercase">Dev</span>
                        </div>
                        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border border-[#0C0B0F] flex items-center justify-center">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping absolute opacity-60" />
                        </span>
                      </div>
                      <div>
                        <div className="font-mono-code text-[11px] font-bold text-[#F6F5F0]">
                          {currentMode.headline}
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed pt-1">
                          {currentMode.detail}
                        </p>
                      </div>
                    </div>

                    {/* Core Production Modules */}
                    <div className="pt-2 border-t border-white/10 space-y-2">
                      <div className="flex items-center justify-between font-mono-code text-[10px] text-slate-400">
                        <span>CORE STACK MODULES</span>
                        <span className="text-[#CE0304] font-semibold">{activeSatellite}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {currentMode.nodes.map((node) => (
                          <button
                            key={node}
                            type="button"
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={() => setActiveSatellite(node)}
                            className={`font-mono-code text-[11px] font-semibold px-2.5 py-1 rounded border cursor-pointer transition-all ${
                              activeSatellite === node
                                ? 'bg-[#F6F5F0] text-[#060405] border-[#F6F5F0] shadow-[0_0_12px_rgba(246,245,240,0.4)]'
                                : 'bg-white/5 text-slate-300 border-white/15 hover:border-[#CE0304]'
                            }`}
                          >
                            {node}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Footer Engineering Status Strip */}
              <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between font-mono-code text-[10px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#CE0304]" />
                  NASHIK, INDIA • PRODUCTION SYSTEMS 2026
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate?.('stack')}
                  className="flex items-center gap-1.5 text-[#F6F5F0] hover:text-[#CE0304] cursor-pointer border-none bg-transparent transition-colors"
                >
                  <span>INSPECT STACK</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* FULL-BLEED KINETIC CROSSHAIR MARQUEE */}
      <div className="marquee-editorial-wrap mt-6">
        <div className="marquee-editorial-track font-condensed text-2xl sm:text-4xl tracking-wide">
          {[...Array(4)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="text-[#CE0304]">FULL-STACK</span>
              <span className="text-white text-xl sm:text-2xl">×</span>
              <span className="text-white">AI SYSTEMS</span>
              <span className="text-[#CE0304] text-xl sm:text-2xl">×</span>
              <span className="text-[#CE0304]">POSTGRESQL</span>
              <span className="text-white text-xl sm:text-2xl">×</span>
              <span className="text-white">REACT NATIVE</span>
              <span className="text-[#CE0304] text-xl sm:text-2xl">×</span>
              <span className="text-[#CE0304]">WEBSOCKETS</span>
              <span className="text-white text-xl sm:text-2xl">×</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
