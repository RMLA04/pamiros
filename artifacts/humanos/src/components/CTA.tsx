import React from 'react';
import { motion } from 'framer-motion';
import networkImage from '@assets/generated_images/mentorship-network.jpg';

export function CTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={networkImage} 
          alt="Network connections" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-background/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card p-12 md:p-20 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-primary/5" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif mb-6">
              Claim your place in the network.
            </h2>
            <p className="text-lg text-foreground/70 mb-10 max-w-2xl mx-auto">
              Whether you are a learner in GBAO ready to unlock your potential, a professional wanting to mentor, or an organization wanting to invest in human capital.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium text-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(245,166,35,0.4)]">
                Join the Waitlist
              </button>
              <button className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-foreground font-medium text-lg hover:bg-white/10 transition-all">
                Request Org Demo
              </button>
            </div>
            
            <p className="text-sm text-foreground/50 mt-8">
              Limited early access available for Q3 2024.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
