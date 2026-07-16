import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { PamiriStar, PamiriBorderPattern } from '@/components/PamiriOrnament';

function Counter({ from, to, duration = 2, suffix = "" }) {
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (inView) {
      let startTime;
      let animationFrame;

      const update = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        // Easing out quad
        const easeOut = progress * (2 - progress);
        setCount(Math.floor(easeOut * (to - from) + from));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(update);
        }
      };

      animationFrame = requestAnimationFrame(update);
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [inView, from, to, duration]);

  return <span ref={nodeRef}>{count.toLocaleString()}{suffix}</span>;
}

export function Metrics() {
  return (
    <section id="impact" className="py-32 relative overflow-hidden text-foreground"
      style={{ background: 'linear-gradient(135deg, hsl(8 55% 12%) 0%, hsl(16 50% 15%) 50%, hsl(8 55% 12%) 100%)' }}
    >
      <div className="absolute inset-0 opacity-10 pamir-pattern mix-blend-overlay" />
      
      <div className="absolute top-0 left-0 right-0 opacity-30">
        <PamiriBorderPattern color="currentColor" className="text-primary" />
      </div>

      <PamiriStar size={200} className="absolute -top-10 -left-10 text-primary opacity-5 pointer-events-none" />
      <PamiriStar size={200} className="absolute -bottom-10 -right-10 text-primary opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div className="space-y-2">
            <div className="text-sm font-medium uppercase tracking-wider text-primary opacity-90">Initial Deployment</div>
            <div className="text-5xl md:text-6xl font-serif text-primary">GBAO</div>
            <div className="text-sm opacity-90 pt-4 border-t border-accent/40 mt-4 text-foreground/80 leading-relaxed">The proving ground for extreme offline-first capabilities.</div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium uppercase tracking-wider text-primary opacity-90">Languages Supported</div>
            <div className="text-5xl md:text-6xl font-serif text-primary">
              <Counter from={0} to={500} suffix="+" />
            </div>
            <div className="text-sm opacity-90 pt-4 border-t border-accent/40 mt-4 text-foreground/80 leading-relaxed">Including unwritten and severely under-resourced dialects.</div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium uppercase tracking-wider text-primary opacity-90">Mentors Network</div>
            <div className="text-5xl md:text-6xl font-serif text-primary">
              <Counter from={0} to={12} suffix="k+" />
            </div>
            <div className="text-sm opacity-90 pt-4 border-t border-accent/40 mt-4 text-foreground/80 leading-relaxed">Global professionals ready to guide the next generation.</div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium uppercase tracking-wider text-primary opacity-90">Goal by 2030</div>
            <div className="text-5xl md:text-6xl font-serif text-primary">
              <Counter from={0} to={1} suffix="B" />
            </div>
            <div className="text-sm opacity-90 pt-4 border-t border-accent/40 mt-4 text-foreground/80 leading-relaxed">Human lives structurally elevated through equal opportunity.</div>
          </div>

        </div>
      </div>
    </section>
  );
}
