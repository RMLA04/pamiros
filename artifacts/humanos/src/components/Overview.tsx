import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Compass, Users, Code, BookOpen, Globe2 } from 'lucide-react';
import { PamiriBorderPattern } from '@/components/PamiriOrnament';

const features = [
  {
    icon: Brain,
    title: "Speaks your language",
    desc: "Ask questions in Shughni, Wakhi, Tajik, or any of 500+ languages. Get answers that fit your world — not just the English-speaking one.",
    color: "text-primary"
  },
  {
    icon: Compass,
    title: "Finds your opportunities",
    desc: "Never miss a scholarship, job, or grant made for someone like you. PamirOS searches globally and surfaces what matches your exact situation.",
    color: "text-secondary"
  },
  {
    icon: Users,
    title: "Connects you with mentors",
    desc: "Get matched with a mentor who came from where you are and went where you want to go. Real people, real advice, your cultural context.",
    color: "text-primary"
  },
  {
    icon: BookOpen,
    title: "Builds your learning plan",
    desc: "A step-by-step learning path built around your schedule, your pace, and your goals — not a one-size curriculum designed for someone else.",
    color: "text-secondary"
  },
  {
    icon: Code,
    title: "Grows your career",
    desc: "From landing your first job to starting your own business — practical guidance, tools, and tracking. In your language, on your timeline.",
    color: "text-primary"
  },
  {
    icon: Globe2,
    title: "Works where you are",
    desc: "Designed for areas with limited internet. PamirOS syncs offline, so a slow connection never stops your progress.",
    color: "text-secondary"
  }
];

export function Overview() {
  return (
    <section id="platform" className="py-32 relative bg-[hsl(12_35%_15%)]">
      <div className="absolute top-0 left-0 right-0 opacity-40">
        <PamiriBorderPattern color="currentColor" className="text-accent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 pt-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm uppercase tracking-widest text-primary font-semibold mb-4">What's inside</h2>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-serif mb-6"
          >
            Everything you need,<br/>
            <span className="text-gradient-saffron">in one place.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-lg text-foreground/80"
          >
            Most tools are built for people who already have access. PamirOS is built for everyone else — and it shows in every feature.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="pamir-card p-8 hover:bg-[hsl(10_32%_25%)] transition-colors group"
            >
              <div className="w-14 h-14 bg-[hsl(16_72%_54%/0.2)] flex items-center justify-center mb-6 border border-accent/30 group-hover:border-accent/60 transition-colors">
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-medium mb-3 group-hover:text-primary transition-colors duration-300">{feature.title}</h3>
              <p className="text-foreground/70 leading-relaxed text-sm">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
