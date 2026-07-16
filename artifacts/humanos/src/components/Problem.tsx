import React from 'react';
import { motion } from 'framer-motion';
import { PamiriStar } from '@/components/PamiriOrnament';

export function Problem() {
  return (
    <section id="vision" className="py-32 relative bg-background overflow-hidden">
      <div className="absolute inset-0 pamir-pattern opacity-10 mix-blend-overlay pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <PamiriStar size={32} className="absolute -top-10 -left-6 text-accent opacity-20" />
              <h2 className="text-sm uppercase tracking-widest text-primary font-semibold mb-4">The Crisis of Context</h2>
              <h3 className="text-4xl md:text-6xl font-serif leading-tight">
                Brilliance is evenly distributed. <br />
                <span className="text-foreground/40">Opportunity is not.</span>
              </h3>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg text-foreground/80 leading-relaxed"
            >
              In the high valleys of the Pamir mountains, a girl who speaks Shughni possesses the exact cognitive capacity to become a world-class engineer. But the world's knowledge is not indexed for her language, her cultural context, or her available infrastructure.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg text-foreground/80 leading-relaxed"
            >
              The current system offers fragmented tools built for the already-connected. We don't need another course marketplace. We need an intelligence layer that translates global opportunity into local possibility.
            </motion.p>
          </div>

          {/* Visual Elements */}
          <div className="relative h-[500px] flex items-center justify-center">
            {/* Glowing Orb */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute w-64 h-64 rounded-full bg-[hsl(16_58%_40%/0.3)] blur-[100px]"
            />
            
            <div className="relative w-full max-w-md space-y-4">
              {[
                { label: "Language Barrier", val: "94%" },
                { label: "Cultural Disconnect", val: "87%" },
                { label: "Mentorship Gap", val: "99%" }
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + (i * 0.1) }}
                  className="pamir-card p-6 flex items-center justify-between"
                >
                  <span className="font-medium text-foreground">{stat.label}</span>
                  <span className="text-2xl font-serif text-primary">{stat.val}</span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
