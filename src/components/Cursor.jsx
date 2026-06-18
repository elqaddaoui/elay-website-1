import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 20, stiffness: 300, mass: 0.4 });
  const sy = useSpring(y, { damping: 20, stiffness: 300, mass: 0.4 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    const over = (e) => {
      const el = e.target;
      setHover(!!el.closest && !!el.closest('[data-cursor="hover"], a, button'));
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
      >
        <motion.div
          animate={{ scale: hover ? 2.2 : 1, opacity: hover ? 0.4 : 0.8 }}
          transition={{ type: 'spring', damping: 18, stiffness: 250 }}
          className="-translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-white mix-blend-difference"
        />
      </motion.div>
      <motion.div
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[99] hidden md:block"
      >
        <motion.div
          animate={{ scale: hover ? 1.4 : 1 }}
          className="-translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full border border-white/30"
        />
      </motion.div>
    </>
  );
}
