import React from 'react';
import { motion } from 'framer-motion';
import intelImage from '@assets/generated_images/pamiri-student.jpg';
import { PamiriDiamond } from '@/components/PamiriOrnament';

export function IntelligenceLayer() {
  return (
    <section className="py-32 relative overflow-hidden bg-background">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative overflow-hidden border border-border shadow-2xl aspect-square"
          >
            <img 
              src={intelImage} 
              alt="Cultural Intelligence" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-background/80 via-transparent to-transparent" />
            
            {/* UI Mockup Overlay */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute bottom-8 left-8 right-8 pamir-card p-6"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 border border-primary/30 bg-[hsl(16_58%_40%/0.15)] flex items-center justify-center text-primary font-serif text-lg">AI</div>
                <div>
                  <div className="text-sm font-medium text-primary">Context Sync: Shughni</div>
                  <div className="text-xs text-foreground/80">Adapting curriculum for Pamir context</div>
                </div>
              </div>
              <div className="h-1.5 w-full bg-background border border-border overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ delay: 1, duration: 2 }}
                  className="h-full bg-primary"
                />
              </div>
            </motion.div>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
                The AI that knows <br/>
                <span className="text-gradient-saffron">where you're from.</span>
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed mb-8">
                Generic AI assumes a western context. HumanOS is built on a foundational understanding of the world's linguistic and cultural diversity, translating global knowledge into a local vernacular.
              </p>
              <ul className="space-y-5">
                {[
                  "Native support for 500+ local languages",
                  "Pedagogy adapted to cultural learning styles",
                  "Offline-first sync for low-connectivity regions",
                  "Context-aware opportunity matching"
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    className="flex items-center gap-4 text-foreground/90 font-medium"
                  >
                    <PamiriDiamond size={12} className="text-primary flex-shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
