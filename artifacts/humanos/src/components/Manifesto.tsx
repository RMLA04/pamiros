import React from 'react';
import { motion } from 'framer-motion';

export function Manifesto() {
  return (
    <section id="manifesto" className="py-32 bg-[#030712] relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-sm uppercase tracking-widest text-primary font-semibold mb-8">Our Manifesto</h2>
          
          <div className="font-serif text-3xl md:text-5xl leading-tight space-y-8 text-foreground/90">
            <p>
              We believe that <span className="text-white">geography should not dictate destiny.</span>
            </p>
            <p>
              We believe that <span className="text-white">intelligence is universal</span>, but the scaffolding to support it has been hoarded.
            </p>
            <p>
              We believe that <span className="text-gradient-blue">technology must adapt to the human</span>, not force the human to adapt to the technology.
            </p>
            <p className="text-gradient-gold">
              It is time to build an operating system for humanity.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
