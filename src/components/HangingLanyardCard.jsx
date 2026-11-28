import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function HangingLanyardCard() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const ropeRestHeight = 20;

  const pathD = useTransform([x, y], ([latestX, latestY]) => {
    const endX = latestX;
    const endY = ropeRestHeight + latestY;
    const controlX = latestX * 0.35;
    const controlY = Math.max(4, endY * 0.5);
    return `M 0 0 Q ${controlX} ${controlY} ${endX} ${endY}`;
  });

  const handleCardClick = () => {
    if (Math.abs(x.get()) < 12 && Math.abs(y.get()) < 12) {
      const contactSection = document.querySelector('#contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="relative flex flex-col items-center select-none z-50">
      <div className="w-5 h-1.5 bg-slate-800 rounded-b flex items-center justify-center relative z-30 border border-white/15 border-t-0">
        <div className="w-2 h-0.5 bg-[#00D4FF] rounded-full" />
      </div>

      <svg
        className="absolute top-1 left-1/2 overflow-visible pointer-events-none z-20"
        style={{ width: 1, height: 1 }}
      >
        <motion.path
          d={pathD}
          fill="none"
          stroke="rgba(0,212,255,0.55)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <motion.div
        drag
        dragConstraints={false}
        dragSnapToOrigin={true}
        dragElastic={0.75}
        dragTransition={{ bounceStiffness: 380, bounceDamping: 20 }}
        style={{ x, y, marginTop: `${ropeRestHeight}px` }}
        animate={{ rotate: [-2.5, 2.5, -2.5] }}
        transition={{ rotate: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
        whileHover={{ scale: 1.05, cursor: 'grab' }}
        whileTap={{ scale: 0.96, cursor: 'grabbing' }}
        onClick={handleCardClick}
        className="relative z-30 flex flex-col items-center cursor-grab active:cursor-grabbing"
      >
        <div className="bg-[#090e1a]/95 text-white border border-[#00D4FF]/40 rounded-lg px-2.5 py-1 shadow-[0_8px_20px_rgba(0,0,0,0.6)] flex items-center gap-1.5 hover:border-[#00D4FF] transition-colors group">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-mono-code text-[10px] font-bold tracking-wider uppercase text-slate-200 group-hover:text-[#00D4FF]">
            OPEN TO SWE
          </span>
          <ArrowUpRight className="w-3 h-3 text-[#00D4FF]" />
        </div>
      </motion.div>
    </div>
  );
}
