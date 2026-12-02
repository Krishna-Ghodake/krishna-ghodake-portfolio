import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only render custom mouse reticle on precision pointer (non-touch) devices
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', updateMousePosition, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-40 hidden md:flex items-center justify-center"
      animate={{
        x: mousePosition.x - 9,
        y: mousePosition.y - 9,
      }}
      transition={{
        type: 'spring',
        stiffness: 900,
        damping: 42,
        mass: 0.08
      }}
    >
      <div className="w-[18px] h-[18px] rounded-full border border-[#CE0304]/80 bg-[#CE0304]/10 flex items-center justify-center">
        <div className="w-1.5 h-1.5 rounded-full bg-[#CE0304]" />
      </div>
    </motion.div>
  );
}
