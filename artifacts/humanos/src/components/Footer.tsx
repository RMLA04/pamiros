import React from 'react';
import { Link } from 'wouter';
import { ChorkhonaLogo, PamiriDivider } from '@/components/PamiriOrnament';

export function Footer() {
  return (
    <footer className="bg-background pt-10 pb-10 relative z-10">
      <PamiriDivider color="text-accent" className="mb-16" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 group mb-6 inline-flex">
              <ChorkhonaLogo size={32} className="text-primary group-hover:scale-110 transition-transform" />
              <span className="font-serif text-2xl tracking-wide font-medium">PamirOS</span>
            </Link>
            <p className="text-foreground/80 max-w-sm mb-8 leading-relaxed font-medium">
              The operating system for human potential. Building the bridge between universal intelligence and equal opportunity.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors text-foreground/80">
                X
              </a>
              <a href="#" className="w-10 h-10 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors text-foreground/80">
                in
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6 text-foreground">Platform</h4>
            <ul className="space-y-4 text-sm text-foreground/80 font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Intelligence Layer</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Mentorship</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Opportunity Graph</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">For Organizations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6 text-foreground">Company</h4>
            <ul className="space-y-4 text-sm text-foreground/80 font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Manifesto</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t-[1px] border-primary/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-foreground/60">
          <p className="font-medium">© {new Date().getFullYear()} PamirOS Inc. All rights reserved.</p>
          <div className="flex gap-6 font-medium">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
