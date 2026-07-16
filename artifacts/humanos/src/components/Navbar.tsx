import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'wouter';
import { Globe, Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 50], ["rgba(5, 11, 24, 0)", "rgba(5, 11, 24, 0.7)"]);
  const backdropBlur = useTransform(scrollY, [0, 50], ["blur(0px)", "blur(12px)"]);
  const borderBottom = useTransform(scrollY, [0, 50], ["1px solid rgba(255, 255, 255, 0)", "1px solid rgba(255, 255, 255, 0.05)"]);

  const navLinks = [
    { label: "Vision", href: "#vision" },
    { label: "Platform", href: "#platform" },
    { label: "Impact", href: "#impact" },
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
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center p-[1px]">
            <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
              <Globe className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <span className="font-serif text-xl tracking-wide font-medium">HumanOS</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                className="text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4 border-l border-border pl-6">
            <button className="text-sm font-medium hover:text-primary transition-colors">
              Sign In
            </button>
            <button className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-all hover:shadow-[0_0_20px_rgba(245,166,35,0.3)]">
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
          className="absolute top-20 left-0 right-0 glass-nav border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
        >
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              className="text-lg py-2 border-b border-white/5"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-4 mt-4">
             <button className="text-lg py-2 text-left">
              Sign In
            </button>
            <button className="bg-primary text-primary-foreground px-5 py-3 rounded-full text-lg font-medium text-center">
              Get Early Access
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
