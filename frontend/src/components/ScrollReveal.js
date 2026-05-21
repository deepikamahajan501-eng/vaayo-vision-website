import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export const ScrollReveal = ({ children, className = '', delay = 0, direction = 'up' }) => {
  const dirs = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 60 },
    right: { x: -60 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...dirs[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const AnimatedCounter = ({ end, suffix = '', prefix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
};

export const SectionHeading = ({ overline, title, subtitle, center = true }) => (
  <div className={`mb-16 ${center ? 'text-center' : ''}`}>
    {overline && (
      <span className="text-sm uppercase tracking-[0.2em] text-[#C9A84C] font-semibold font-sans">
        {overline}
      </span>
    )}
    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-3 tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="text-base md:text-lg text-slate-300 font-light mt-4 max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);

export default ScrollReveal;
