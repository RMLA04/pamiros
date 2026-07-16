import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PamiriStar } from '@/components/PamiriOrnament';
import heroImage from '@assets/generated_images/pamir-hero.jpg';

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
      {/* Dynamic Background */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-background/25 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-accent/10 to-transparent z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(16_72%_54%/0.15)_0%,transparent_50%)] z-10" />
        <img 
          src={heroImage} 
          alt="Pamir Mountains" 
          className="w-full h-full object-cover object-center scale-105"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-none border border-accent/50 bg-background/50 backdrop-blur-md mb-8 shadow-[0_0_15px_hsl(16_58%_40%/0.3)]"
        >
          <span className="w-2 h-2 rounded-none rotate-45 bg-primary animate-pulse" />
          <span className="text-sm tracking-wide text-foreground/90 font-medium">Now live in GBAO, Tajikistan · Expanding globally in 2026</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif tracking-tight leading-[1.1] mb-6 relative"
        >
          {/* Saffron glow behind headline */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/20 blur-[100px] z-[-1] pointer-events-none" />
          The Operating System <br />
          <span className="text-gradient-saffron">for Human Potential.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <PamiriStar size={20} className="text-primary opacity-60" />
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-foreground/80 max-w-2xl mb-12 leading-relaxed"
        >
          PamirOS is a personal AI companion that speaks your language, understands your culture, and builds a step-by-step roadmap — from where you are today to where you want to be. No matter where on earth you live.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button className="w-full sm:w-auto px-8 py-4 rounded-none bg-primary text-primary-foreground font-medium text-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_hsl(38_82%_52%/0.3)]">
            Join the Waitlist
          </button>
          <button className="w-full sm:w-auto px-8 py-4 rounded-none border border-border bg-background/50 backdrop-blur-sm text-foreground font-medium text-lg hover:bg-muted transition-all">
            Explore the Vision
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest text-primary uppercase font-medium">Discover</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}
