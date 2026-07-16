import React from 'react';
import { motion } from 'framer-motion';
import { PamiriStar, PamiriDivider } from '@/components/PamiriOrnament';

export function Manifesto() {
  return (
    <section id="manifesto" className="py-40 bg-[hsl(12_40%_11%)] relative overflow-hidden">
      <div className="absolute inset-0 pamir-pattern opacity-[0.04]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <PamiriStar size={800} className="text-primary opacity-[0.03] pointer-events-none" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="flex items-center justify-center gap-4 mb-12">
            <PamiriStar size={16} className="text-accent" />
            <h2 className="text-sm uppercase tracking-widest text-primary font-semibold">Our Manifesto</h2>
            <PamiriStar size={16} className="text-accent" />
          </div>
          
          <div className="font-serif text-3xl md:text-5xl leading-tight text-foreground/80 space-y-12">
            <p>
              We believe that <br/> <span className="text-primary font-medium">geography should not dictate destiny.</span>
            </p>
            <PamiriDivider className="opacity-50 w-1/2 mx-auto" color="text-accent" />
            <p>
              We believe that <br/> <span className="text-foreground">intelligence is universal</span>, <br/> but the scaffolding to support it has been hoarded.
            </p>
            <PamiriDivider className="opacity-50 w-1/2 mx-auto" color="text-accent" />
            <p>
              We believe that <br/> <span className="text-secondary font-medium">technology must adapt to the human</span>, <br/> not force the human to adapt to the technology.
            </p>
            <div className="pt-12">
              <p className="text-gradient-saffron text-4xl md:text-6xl font-medium tracking-tight">
                It is time to build an operating system for humanity.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
