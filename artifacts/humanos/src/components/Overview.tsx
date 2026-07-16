import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Compass, Users, Code, BookOpen, Globe2 } from 'lucide-react';
import { PamiriBorderPattern } from '@/components/PamiriOrnament';

const features = [
  {
    icon: Brain,
    title: "Cultural Intelligence",
    desc: "AI trained on 500+ languages and cultural contexts, including rare languages like Shughni, Wakhi, and Rushani.",
    color: "text-primary"
  },
  {
    icon: Compass,
    title: "Opportunity Discovery",
    desc: "AI-matched jobs, grants, scholarships, and fellowships curated specifically for your context and ambition.",
    color: "text-secondary"
  },
  {
    icon: Users,
    title: "Mentorship Network",
    desc: "Cross-cultural, cross-generational mentorship at scale. Connecting ambition with experience.",
    color: "text-primary"
  },
  {
    icon: BookOpen,
    title: "Lifelong Pathways",
    desc: "Personalized learning journeys from age 6 to 96, constantly adapting to your pace and goals.",
    color: "text-secondary"
  },
  {
    icon: Code,
    title: "Career Development",
    desc: "From first job to entrepreneurship. Tools, playbooks, and automated tracking for your professional growth.",
    color: "text-primary"
  },
  {
    icon: Globe2,
    title: "Cultural Preservation",
    desc: "Tools to document, share, and celebrate local traditions, ensuring globalization doesn't mean homogenization.",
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
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-serif mb-6"
          >
            A unified ecosystem for <br/>
            <span className="text-gradient-saffron">human flourishing.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-lg text-foreground/80"
          >
            No more switching between a dozen disconnected apps. PamirOS brings intelligence, education, network, and opportunity into a single, cohesive layer.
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
