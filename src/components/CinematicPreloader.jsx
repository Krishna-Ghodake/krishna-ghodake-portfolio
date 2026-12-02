import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function MiniHumanLeft({ phase }) {
  // Stands on the Beach White top half and lifts the top screen UP on exit
  const isWalking = phase === 'walk';
  const isPulling = phase === 'pull';

  return (
    <motion.svg
      width="56"
      height="68"
      viewBox="0 0 56 68"
      fill="none"
      animate={
        isWalking
          ? { y: [0, -5, 0, -5, 0], rotate: [-4, 4, -4, 4, 0] }
          : isPulling
          ? { rotate: [-14, -6, -16, -8], y: [0, 2, 0] }
          : { y: -10, scale: 1.05 }
      }
      transition={{ duration: 0.55, repeat: isWalking || isPulling ? Infinity : 0, ease: 'easeInOut' }}
      className="overflow-visible drop-shadow-sm"
    >
      {/* Cute Red Beanie */}
      <path d="M20 12C20 7.5 23.5 5 28 5C32.5 5 36 7.5 36 12H20Z" fill="#CE0304" />
      <circle cx="28" cy="4" r="2.5" fill="#CE0304" />

      {/* Head */}
      <circle cx="28" cy="17" r="7.5" fill="#060405" />
      {/* Tiny expressive eyes looking toward center seam */}
      <circle cx="30.5" cy="16.5" r="1.1" fill="#F6F5F0" />
      <circle cx="33.5" cy="16.5" r="1.1" fill="#F6F5F0" />

      {/* Body Capsule */}
      <rect x="21" y="26" width="14" height="19" rx="6.5" fill="#060405" />
      {/* Tiny Crimson Emblem */}
      <rect x="25.5" y="31" width="5" height="5" rx="1.5" fill="#CE0304" />

      {/* Reaching / Lifting Arm */}
      <motion.g
        style={{ originX: '33px', originY: '30px' }}
        animate={
          isPulling
            ? { rotate: [0, -14, 0] }
            : isWalking
            ? { rotate: [-12, 12, -12] }
            : { rotate: -25 }
        }
        transition={{ duration: 0.4, repeat: isPulling || isWalking ? Infinity : 0 }}
      >
        <path
          d="M33 30 L47 35"
          stroke="#060405"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="47" cy="35" r="3" fill="#CE0304" />
      </motion.g>

      {/* Back Balancing Arm */}
      <path d="M22 31 L14 38" stroke="#060405" strokeWidth="3.6" strokeLinecap="round" />

      {/* Animated Legs + Crimson Sneakers */}
      <motion.g
        animate={isWalking ? { rotate: [-15, 15, -15] } : { rotate: 0 }}
        style={{ originX: '24px', originY: '45px' }}
        transition={{ duration: 0.35, repeat: isWalking ? Infinity : 0 }}
      >
        <path d="M24 45 L21 58" stroke="#060405" strokeWidth="4" strokeLinecap="round" />
        <rect x="17" y="57" width="8" height="4" rx="2" fill="#CE0304" />
      </motion.g>

      <motion.g
        animate={isWalking ? { rotate: [15, -15, 15] } : { rotate: 0 }}
        style={{ originX: '32px', originY: '45px' }}
        transition={{ duration: 0.35, repeat: isWalking ? Infinity : 0 }}
      >
        <path d="M32 45 L35 58" stroke="#060405" strokeWidth="4" strokeLinecap="round" />
        <rect x="31" y="57" width="8" height="4" rx="2" fill="#CE0304" />
      </motion.g>
    </motion.svg>
  );
}

function MiniHumanRight({ phase }) {
  // Braces on the Black bottom half and pulls/pushes the lower curtain DOWN on exit
  const isWalking = phase === 'walk';
  const isPulling = phase === 'pull';

  return (
    <motion.svg
      width="56"
      height="68"
      viewBox="0 0 56 68"
      fill="none"
      animate={
        isWalking
          ? { y: [0, -5, 0, -5, 0], rotate: [4, -4, 4, -4, 0] }
          : isPulling
          ? { rotate: [14, 6, 16, 8], y: [0, 2, 0] }
          : { y: 10, scale: 1.05 }
      }
      transition={{ duration: 0.55, repeat: isWalking || isPulling ? Infinity : 0, ease: 'easeInOut' }}
      className="overflow-visible"
    >
      {/* Stylish Cap */}
      <path d="M18 12H37L39 14H18V12Z" fill="#CE0304" />
      <path d="M20 12C20 7.5 23.5 5 28 5C32.5 5 36 7.5 36 12H20Z" fill="#CE0304" />

      {/* Head in Warm Beach White */}
      <circle cx="28" cy="17" r="7.5" fill="#F6F5F0" />
      <circle cx="22.5" cy="16.5" r="1.1" fill="#060405" />
      <circle cx="25.5" cy="16.5" r="1.1" fill="#060405" />

      {/* Jacket Body in Warm Beach White */}
      <rect x="21" y="26" width="14" height="19" rx="6.5" fill="#F6F5F0" />
      <rect x="25.5" y="31" width="5" height="5" rx="1.5" fill="#CE0304" />

      {/* Reaching Arm grabbing the Horizon */}
      <motion.g
        style={{ originX: '23px', originY: '30px' }}
        animate={
          isPulling
            ? { rotate: [0, 14, 0] }
            : isWalking
            ? { rotate: [12, -12, 12] }
            : { rotate: 25 }
        }
        transition={{ duration: 0.4, repeat: isPulling || isWalking ? Infinity : 0 }}
      >
        <path
          d="M23 30 L9 25"
          stroke="#F6F5F0"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="9" cy="25" r="3" fill="#CE0304" />
      </motion.g>

      {/* Balancing Arm */}
      <path d="M34 31 L42 38" stroke="#F6F5F0" strokeWidth="3.6" strokeLinecap="round" />

      {/* Legs + Red Sneakers */}
      <motion.g
        animate={isWalking ? { rotate: [15, -15, 15] } : { rotate: 0 }}
        style={{ originX: '24px', originY: '45px' }}
        transition={{ duration: 0.35, repeat: isWalking ? Infinity : 0 }}
      >
        <path d="M24 45 L21 58" stroke="#F6F5F0" strokeWidth="4" strokeLinecap="round" />
        <rect x="17" y="57" width="8" height="4" rx="2" fill="#CE0304" />
      </motion.g>

      <motion.g
        animate={isWalking ? { rotate: [-15, 15, -15] } : { rotate: 0 }}
        style={{ originX: '32px', originY: '45px' }}
        transition={{ duration: 0.35, repeat: isWalking ? Infinity : 0 }}
      >
        <path d="M32 45 L35 58" stroke="#F6F5F0" strokeWidth="4" strokeLinecap="round" />
        <rect x="31" y="57" width="8" height="4" rx="2" fill="#CE0304" />
      </motion.g>
    </motion.svg>
  );
}

export default function CinematicPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('walk'); // 'walk' | 'pull' | 'lift'
  const [isLeaving, setIsLeaving] = useState(false);
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -999, y: -999, active: false });

  // Subtle interactive ambient motes in Beach White, Black & Red
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const motes = Array.from({ length: 30 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.7 + 1.0,
      isRed: i % 4 === 0
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (mouseRef.current.active) {
        const glow = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          6,
          mouseRef.current.x,
          mouseRef.current.y,
          190
        );
        glow.addColorStop(0, 'rgba(206, 3, 4, 0.15)');
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      motes.forEach((m) => {
        m.x += m.vx;
        m.y += m.vy;
        if (m.x < 0 || m.x > canvas.width) m.vx *= -1;
        if (m.y < 0 || m.y > canvas.height) m.vy *= -1;

        const inTopHalf = m.y < canvas.height / 2;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        if (m.isRed) {
          ctx.fillStyle = 'rgba(206, 3, 4, 0.72)';
        } else {
          ctx.fillStyle = inTopHalf
            ? 'rgba(6, 4, 5, 0.18)'
            : 'rgba(246, 245, 240, 0.24)';
        }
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

  const triggerComplete = () => {
    if (isLeaving) return;
    setPhase('lift');
    setIsLeaving(true);
    setProgress(100);
    setTimeout(() => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      onComplete();
    }, 580);
  };

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const duration = 3000;
    const stepMs = 25;
    const stepVal = 100 / (duration / stepMs);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + stepVal);
        if (next >= 32 && next < 86) {
          setPhase('pull');
        } else if (next >= 86) {
          setPhase('lift');
        }
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(triggerComplete, 120);
          return 100;
        }
        return next;
      });
    }, stepMs);

    return () => {
      clearInterval(timer);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, []);

  const stageLabel =
    phase === 'walk'
      ? 'APPROACHING STAGE'
      : phase === 'pull'
      ? 'OPENING THE CURTAINS'
      : 'CLEAR FOR LAUNCH';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={triggerComplete}
      onMouseMove={(e) => {
        mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
      }}
      onMouseLeave={() => {
        mouseRef.current.active = false;
      }}
      aria-label="Loading Krishna G-Portfolio"
      className="fixed inset-0 z-[99999] select-none overflow-hidden cursor-pointer"
    >
      {/* TOP BEACH WHITE CURTAIN + TINY LEFT HUMAN PULLING IT UP */}
      <motion.div
        animate={{ y: isLeaving ? '-100%' : '0%' }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#F6F5F0] flex flex-col justify-end items-center"
      >
        {/* Minimal Corner Pill */}
        <div className="mb-auto mt-8 font-mono-code text-[10px] tracking-[0.26em] uppercase text-[#060405]/70 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#CE0304] animate-ping" />
          <span>{stageLabel}</span>
        </div>

        {/* Left Mini Human Standing Right On the Horizon Lifting Top Half */}
        <motion.div
          initial={{ x: -160, opacity: 0 }}
          animate={{
            x: phase === 'walk' ? -60 : -28,
            opacity: 1
          }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 -mb-[5px]"
        >
          <AnimatePresence>
            {phase === 'pull' && (
              <motion.span
                initial={{ opacity: 0, y: 6, scale: 0.85 }}
                animate={{ opacity: 1, y: -4, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute -top-6 left-1/2 -translate-x-1/2 font-mono-code text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#CE0304] text-white whitespace-nowrap shadow-sm"
              >
                HEAVE!
              </motion.span>
            )}
          </AnimatePresence>
          <MiniHumanLeft phase={phase} />
        </motion.div>
      </motion.div>

      {/* BOTTOM PITCH BLACK CURTAIN + TINY RIGHT HUMAN PULLING IT DOWN + NAME */}
      <motion.div
        animate={{ y: isLeaving ? '100%' : '0%' }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#060405] flex flex-col justify-between items-center pb-8"
      >
        {/* Right Mini Human Hanging Beneath Seam Pulling Lower Curtain Down */}
        <motion.div
          initial={{ x: 160, opacity: 0 }}
          animate={{
            x: phase === 'walk' ? 60 : 28,
            opacity: 1
          }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 mt-1"
        >
          <MiniHumanRight phase={phase} />
          <AnimatePresence>
            {phase === 'pull' && (
              <motion.span
                initial={{ opacity: 0, y: -4, scale: 0.85 }}
                animate={{ opacity: 1, y: 4, scale: 1 }}
                exit={{ opacity: 0 }}
                className="block mt-1 font-mono-code text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#F6F5F0] text-[#060405] whitespace-nowrap text-center"
              >
                PULL!
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Clean Signature Name at Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="relative z-20 text-center space-y-1.5 px-4 sm:px-6"
        >
          <h1 className="font-condensed text-3xl sm:text-6xl leading-none tracking-tight text-[#F6F5F0]">
            KRISHNA <span className="text-[#CE0304]">GHODAKE</span>
          </h1>
          <div className="font-mono-code text-[9px] sm:text-[10px] tracking-[0.22em] sm:tracking-[0.28em] uppercase text-slate-400">
            FULL-STACK ENGINEER • {Math.round(progress)}%
          </div>
        </motion.div>
      </motion.div>

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

      {/* Center Crimson Horizon Filament + Kinetic Collision Spark */}
      <motion.div
        animate={{ opacity: isLeaving ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        className="relative z-20 w-full h-full flex items-center justify-center pointer-events-none"
      >
        <div className="relative w-full h-[2px] bg-[#060405]/20 overflow-hidden">
          <motion.div
            className="h-full bg-[#CE0304] shadow-[0_0_20px_rgba(206,3,4,0.85)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Tiny Spark Burst Right Between Both Humans While Tugging */}
        {phase === 'pull' && (
          <motion.div
            animate={{ scale: [0.7, 1.35, 0.7], rotate: [0, 45, 90] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="absolute w-4 h-4 rounded-full border-2 border-[#CE0304] bg-[#F6F5F0] shadow-[0_0_16px_rgba(206,3,4,0.9)]"
          />
        )}
      </motion.div>
    </motion.div>
  );
}
