import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "For the first time, I don't feel like I have to leave my mountains to join the world. The world was brought to me, in a language my grandmother understands.",
    author: "Alina S.",
    role: "Student & Developer",
    location: "Khorog, GBAO",
    delay: 0
  },
  {
    quote: "We've been trying to solve global education for decades. HumanOS realized that education without cultural context and opportunity pathways is just noise.",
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
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif mb-4">A bridge across worlds.</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">From the Pamirs to Silicon Valley, the network is growing.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: t.delay, duration: 0.8 }}
              className="glass-card p-8 rounded-3xl flex flex-col justify-between"
            >
              <p className="text-lg leading-relaxed mb-8 text-foreground/90 font-light italic">
                "{t.quote}"
              </p>
              <div>
                <div className="font-medium text-primary">{t.author}</div>
                <div className="text-sm text-foreground/60">{t.role}</div>
                <div className="text-xs text-secondary mt-1 tracking-wide uppercase">{t.location}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
