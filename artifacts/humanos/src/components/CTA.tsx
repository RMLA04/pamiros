import React from 'react';
import { motion } from 'framer-motion';
import valleyImage from '@assets/generated_images/pamir-valley.jpg';

export function CTA() {
  return (
    <section className="relative py-32 overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <img 
          src={valleyImage} 
          alt="Pamir valley aerial" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-background/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(8_45%_7%)] via-background/80 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="pamir-card p-12 md:p-20 relative overflow-hidden"
          style={{
            borderImageSource: "linear-gradient(to bottom right, hsl(38 82% 52%), hsl(16 58% 40%))",
            borderImageSlice: 1
          }}
        >
          <div className="absolute inset-0 bg-accent/5" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif mb-6 text-foreground">
              Claim your place in the network.
            </h2>
            <p className="text-lg text-foreground/80 mb-10 max-w-2xl mx-auto font-medium">
              Whether you are a learner in GBAO ready to unlock your potential, a professional wanting to mentor, or an organization wanting to invest in human capital.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-primary text-[hsl(8_45%_7%)] font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_hsl(38_82%_52%/0.4)]">
                Join the Waitlist
              </button>
              <button className="w-full sm:w-auto px-8 py-4 border border-accent bg-background/50 text-foreground font-medium text-lg hover:bg-muted transition-all">
                Request Org Demo
              </button>
            </div>
            
            <p className="text-sm text-foreground/60 mt-8">
              Limited early access available for Q3 2024.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
