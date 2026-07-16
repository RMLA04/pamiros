import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';
import { ChorkhonaLogo } from '@/components/PamiriOrnament';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 50], ["rgba(13, 6, 6, 0)", "rgba(13, 6, 6, 0.9)"]);
  const backdropBlur = useTransform(scrollY, [0, 50], ["blur(0px)", "blur(12px)"]);
  const borderBottom = useTransform(scrollY, [0, 50], ["1px solid rgba(255, 255, 255, 0)", "1px solid hsl(15 25% 18%)"]);

  const navLinks = [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Features", href: "#platform" },
    { label: "Stories", href: "#impact" },
    { label: "Manifesto", href: "#manifesto" },
  ];

  return (
    <motion.nav
      style={{
        background: backgroundY,
        backdropFilter: backdropBlur,
        borderBottom,
      }}
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <ChorkhonaLogo size={32} className="text-primary group-hover:scale-110 transition-transform" />
          <span className="font-serif text-2xl tracking-wide font-medium">PamirOS</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                className="text-sm text-foreground/80 hover:text-primary transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4 border-l border-border pl-6">
            <button className="text-sm font-medium hover:text-primary transition-colors">
              Sign In
            </button>
            <button className="bg-primary text-primary-foreground px-5 py-2.5 rounded-none text-sm font-medium hover:bg-primary/90 transition-all shadow-[0_0_15px_hsl(38_82%_52%/0.2)]">
              Get Early Access
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-foreground p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-0 right-0 glass-nav border-b border-border p-6 flex flex-col gap-4 md:hidden"
        >
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              className="text-lg py-2 border-b border-white/5 hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-4 mt-4">
             <button className="text-lg py-2 text-left hover:text-primary transition-colors">
              Sign In
            </button>
            <button className="bg-primary text-primary-foreground px-5 py-3 rounded-none text-lg font-medium text-center shadow-[0_0_15px_hsl(38_82%_52%/0.2)]">
              Get Early Access
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
