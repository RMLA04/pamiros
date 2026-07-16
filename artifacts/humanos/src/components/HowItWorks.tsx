import React from 'react';
import { motion } from 'framer-motion';
import { UserCircle, Map, Rocket } from 'lucide-react';

const steps = [
  {
    number: "01",
    icon: UserCircle,
    title: "Tell us who you are",
    desc: "Choose your language, share your background, your interests, and what you want to achieve in life. PamirOS meets you exactly where you are — no assumptions, no western defaults.",
    detail: "Available in Shughni, Wakhi, Tajik, Russian, English, and 500+ more languages.",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/30"
  },
  {
    number: "02",
    icon: Map,
    title: "Get your personal roadmap",
    desc: "Your AI companion analyzes your goals and context, then builds a clear, actionable plan — courses, skills to learn, mentors to meet, scholarships to apply for. Updated as you grow.",
    detail: "Adapts in real time. Works offline in areas with limited connectivity.",
    color: "text-secondary",
    bg: "bg-secondary/10",
    border: "border-secondary/30"
  },
  {
    number: "03",
    icon: Rocket,
    title: "Connect, learn, and grow",
    desc: "Follow your roadmap day by day. Learn from mentors who came from where you are. Discover jobs, grants, and opportunities matched specifically to you. Track your progress.",
    detail: "Mentors, employers, and educators on one connected platform.",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/30"
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 relative bg-background overflow-hidden">
      <div className="absolute inset-0 pamir-pattern opacity-[0.07] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <h2 className="text-sm uppercase tracking-widest text-primary font-semibold mb-4">How It Works</h2>
          <p className="text-4xl md:text-5xl font-serif leading-tight">
            From sign-up to your first <br />
            <span className="text-gradient-saffron">big opportunity.</span>
          </p>
          <p className="text-foreground/70 mt-6 text-lg">Three steps. Fully in your language. Free to start.</p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-[2px] bg-gradient-to-r from-primary/30 via-secondary/30 to-accent/30 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="relative"
              >
                {/* Step number bubble */}
                <div className={`relative z-10 w-14 h-14 ${step.bg} border ${step.border} flex items-center justify-center mb-8 mx-auto lg:mx-0`}>
                  <step.icon className={`w-6 h-6 ${step.color}`} />
                  <span className={`absolute -top-3 -right-3 text-xs font-mono font-bold ${step.color} bg-background border ${step.border} w-7 h-7 flex items-center justify-center`}>
                    {step.number}
                  </span>
                </div>

                <div className="pamir-card p-8">
                  <h3 className={`text-xl font-semibold mb-3 ${step.color}`}>{step.title}</h3>
                  <p className="text-foreground/80 leading-relaxed mb-5">{step.desc}</p>
                  <p className="text-sm text-foreground/50 border-t border-border pt-4 leading-relaxed">{step.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA nudge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <button className="px-8 py-4 bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_hsl(38_92%_58%/0.35)]">
            Start for free — no account needed yet
          </button>
          <p className="text-foreground/50 text-sm mt-3">Join 12,000+ people already on the waitlist</p>
        </motion.div>
      </div>
    </section>
  );
}
