import React from 'react';
import { Globe } from 'lucide-react';
import { Link } from 'wouter';

export function Footer() {
  return (
    <footer className="bg-background pt-20 pb-10 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-6 inline-flex">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center p-[1px]">
                <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                  <Globe className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <span className="font-serif text-xl tracking-wide font-medium">HumanOS</span>
            </Link>
            <p className="text-foreground/60 max-w-sm mb-8 leading-relaxed">
              The operating system for human potential. Building the bridge between universal intelligence and equal opportunity.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors text-foreground/60 hover:text-foreground">
                X
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors text-foreground/60 hover:text-foreground">
                in
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-foreground/60">
              <li><a href="#" className="hover:text-primary transition-colors">Intelligence Layer</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Mentorship</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Opportunity Graph</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">For Organizations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-foreground/60">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Manifesto</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-foreground/40">
          <p>© {new Date().getFullYear()} HumanOS Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
