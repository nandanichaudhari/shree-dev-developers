import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Calendar, Menu, X, ChevronRight, Phone, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenBookingModal: (projectName?: string) => void;
  onOpenAiAssistant?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBookingModal, onOpenAiAssistant }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'Masterplan', href: '#masterplan' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Investment', href: '#investment-benefits' },
    { name: 'FAQs', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
      <div 
        className={`transition-all duration-500 ease-in-out ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3 border-b border-[#C8A96A]/20' 
            : 'bg-transparent backdrop-blur-sm py-5 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left Side: Luxury Animated Logo */}
          <a href="#home" className="focus:outline-none transition-transform hover:scale-105">
            <Logo variant="dark" showTagline={true} />
          </a>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-semibold tracking-wider uppercase text-[#202020]/80 hover:text-[#1E4D3A] transition-colors relative py-1 group"
              >
                <span>{link.name}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#C8A96A] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Right Side: Primary CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {onOpenAiAssistant && (
              <button
                onClick={onOpenAiAssistant}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#143528] text-[#E5D2A8] text-xs font-bold tracking-wider hover:bg-[#1E4D3A] transition-colors border border-[#C8A96A]/40 shadow-sm cursor-pointer"
                title="Ask AI Project Assistant"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C8A96A] animate-pulse" />
                <span>AI Assistant</span>
              </button>
            )}

            <a
              href="tel:+919876543210"
              className="p-2.5 rounded-full border border-[#1E4D3A]/20 text-[#1E4D3A] hover:bg-[#1E4D3A]/5 transition-colors"
              title="Call Sales Desk"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={() => onOpenBookingModal()}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold tracking-wider uppercase gold-glow-hover border border-[#C8A96A]/50 shadow-md cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C8A96A]" />
              <span>Book a Site Visit</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl text-[#202020] hover:bg-black/5 focus:outline-none transition-transform active:scale-95"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#1E4D3A]" /> : <Menu className="w-6 h-6 text-[#1E4D3A]" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Full-Screen Slide Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[65px] bg-[#FCFBF8]/98 backdrop-blur-xl z-40 p-6 flex flex-col justify-between border-t border-[#C8A96A]/20 animate-in slide-in-from-top-4 duration-300">
          <div className="space-y-3 pt-2">
            <div className="text-[11px] font-bold tracking-widest text-[#C8A96A] uppercase pb-2 border-b border-black/5">
              Menu Navigation
            </div>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-semibold text-[#202020] hover:text-[#1E4D3A] py-2.5 border-b border-black/5"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-[#C8A96A]" />
              </a>
            ))}
          </div>

          <div className="space-y-3 pb-8">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBookingModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold uppercase tracking-wider gold-glow-hover border border-[#C8A96A]/50 shadow-lg"
            >
              <Calendar className="w-4 h-4 text-[#C8A96A]" />
              <span>Book a Site Visit</span>
            </button>

            <a
              href="tel:+919876543210"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full border border-[#1E4D3A]/30 text-[#1E4D3A] text-xs font-semibold uppercase tracking-wider bg-white/80"
            >
              <Phone className="w-4 h-4 text-[#C8A96A]" />
              <span>Call Hotline: +91 98765 43210</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

