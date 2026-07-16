import React from 'react';
import { motion } from 'framer-motion';
import { PamiriDivider } from '@/components/PamiriOrnament';

const testimonials = [
  {
    quote: "For the first time, I don't feel like I have to leave my mountains to join the world. The world was brought to me, in a language my grandmother understands.",
    author: "Alina S.",
    role: "Student & Developer",
    location: "Khorog, GBAO",
    delay: 0
  },
  {
    quote: "We've been trying to solve global education for decades. PamirOS realized that education without cultural context and opportunity pathways is just noise.",
    author: "Dr. James Chen",
    role: "Director of Global Learning",
    location: "Silicon Valley",
    delay: 0.2
  },
  {
    quote: "I've mentored brilliant kids from rural areas before, but the gap in context was always hard to bridge. The OS translates my advice into actionable, local steps for them.",
    author: "Fatima R.",
    role: "Senior Engineer",
    location: "London (Diaspora)",
    delay: 0.4
  }
];

export function Testimonials() {
  return (
    <section className="py-32 relative bg-[hsl(10_32%_15%)]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <PamiriDivider />
          <h2 className="text-sm uppercase tracking-widest text-primary font-semibold mb-4">Real people. Real results.</h2>
          <p className="text-4xl md:text-5xl font-serif mb-4 text-foreground">What our users say.</p>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">From a student in the Pamir mountains to a senior engineer in London — here's what PamirOS means to them.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: t.delay, duration: 0.8 }}
              className="pamir-card p-10 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Decorative Geometric Quote */}
              <div className="absolute top-4 left-6 text-9xl font-serif text-accent opacity-15 select-none pointer-events-none leading-none">
                ❝
              </div>
              
              <p className="text-lg leading-relaxed mb-10 text-foreground/90 font-medium relative z-10">
                {t.quote}
              </p>
              <div className="relative z-10 border-t border-border pt-4">
                <div className="font-medium text-primary text-lg">{t.author}</div>
                <div className="text-sm text-foreground/70 mb-1">{t.role}</div>
                <div className="text-sm text-secondary font-medium tracking-wide">{t.location}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
