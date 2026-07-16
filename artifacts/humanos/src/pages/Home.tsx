import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Problem } from '@/components/Problem';
import { HowItWorks } from '@/components/HowItWorks';
import { Overview } from '@/components/Overview';
import { IntelligenceLayer } from '@/components/IntelligenceLayer';
import { Metrics } from '@/components/Metrics';
import { Testimonials } from '@/components/Testimonials';
import { Manifesto } from '@/components/Manifesto';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Overview />
        <IntelligenceLayer />
        <Metrics />
        <Testimonials />
        <Manifesto />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
