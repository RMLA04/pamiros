import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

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
    <section id="impact" className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 topographic-bg mix-blend-multiply" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div className="space-y-2">
            <div className="text-sm font-medium uppercase tracking-wider opacity-80">Initial Deployment</div>
            <div className="text-5xl md:text-6xl font-serif">GBAO</div>
            <div className="text-sm opacity-80 pt-2 border-t border-primary-foreground/20 mt-4">The proving ground for extreme offline-first capabilities.</div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium uppercase tracking-wider opacity-80">Languages Supported</div>
            <div className="text-5xl md:text-6xl font-serif">
              <Counter from={0} to={500} suffix="+" />
            </div>
            <div className="text-sm opacity-80 pt-2 border-t border-primary-foreground/20 mt-4">Including unwritten and severely under-resourced dialects.</div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium uppercase tracking-wider opacity-80">Mentors Network</div>
            <div className="text-5xl md:text-6xl font-serif">
              <Counter from={0} to={12} suffix="k+" />
            </div>
            <div className="text-sm opacity-80 pt-2 border-t border-primary-foreground/20 mt-4">Global professionals ready to guide the next generation.</div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium uppercase tracking-wider opacity-80">Goal by 2030</div>
            <div className="text-5xl md:text-6xl font-serif">
              <Counter from={0} to={1} suffix="B" />
            </div>
            <div className="text-sm opacity-80 pt-2 border-t border-primary-foreground/20 mt-4">Human lives structurally elevated through equal opportunity.</div>
          </div>

        </div>
      </div>
    </section>
  );
}
