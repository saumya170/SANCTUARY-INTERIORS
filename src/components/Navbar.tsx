import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, PhoneCall, Database } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface NavbarProps {
  onBookConsultation: () => void;
  onOpenAdminBookings?: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookConsultation, onOpenAdminBookings, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Process', href: '#process' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#1A1A1A]/10 py-4 shadow-xs'
            : 'bg-gradient-to-b from-[#1A1A1A]/70 via-[#1A1A1A]/30 to-transparent py-6 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex flex-col tracking-widest"
          >
            <span
              className={`font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-widest uppercase transition-colors ${
                isScrolled ? 'text-[#1A1A1A]' : 'text-white'
              }`}
            >
              SANCTUARY
            </span>
            <span
              className={`text-[8px] sm:text-[9px] uppercase tracking-[0.35em] font-medium ${
                isScrolled ? 'text-[#1A1A1A]/70' : 'text-[#C5A27D]'
              }`}
            >
              INTERIORS
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10 text-[11px] font-medium uppercase tracking-[0.2em]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`transition-colors relative py-1 hover:text-[#C5A27D] ${
                    isScrolled
                      ? isActive
                        ? 'text-[#C5A27D] font-semibold border-b border-[#1A1A1A]'
                        : 'text-[#1A1A1A]'
                      : isActive
                      ? 'text-[#C5A27D] font-semibold border-b border-white'
                      : 'text-stone-200'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center space-x-3">
            {onOpenAdminBookings && (
              <button
                onClick={onOpenAdminBookings}
                className={`hidden md:inline-flex items-center space-x-1.5 px-3 py-2 text-[10px] font-mono uppercase tracking-wider transition-all duration-300 ${
                  isScrolled
                    ? 'bg-[#1A1A1A]/5 text-[#1A1A1A] hover:bg-[#C5A27D]/20 border border-[#1A1A1A]/10'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                }`}
                title="View Supabase Saved Bookings"
              >
                <Database className="w-3.5 h-3.5 text-[#C5A27D]" />
                <span className="hidden sm:inline">Bookings DB</span>
              </button>
            )}

            <button
              onClick={onBookConsultation}
              className={`hidden sm:inline-flex items-center space-x-2 px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                isScrolled
                  ? 'bg-[#1A1A1A] text-white hover:bg-[#C5A27D]'
                  : 'bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-[#C5A27D] hover:border-[#C5A27D]'
              }`}
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className={`lg:hidden p-2 rounded-sm transition-colors ${
                isScrolled ? 'text-[#1A1A1A] hover:bg-[#E8E2D5]' : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Slide-out Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#141312] text-white flex flex-col justify-between p-8 md:p-12 animate-fade-in lg:hidden">
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <div>
              <span className="font-serif text-2xl font-medium tracking-widest text-white">
                SANCTUARY INTERIORS
              </span>
              <p className="text-[10px] uppercase tracking-widest text-[#C5A27D]">
                Architectural Interior Studio
              </p>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-stone-300 hover:text-white"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="flex flex-col space-y-6 my-8">
            {navLinks.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="group flex items-center justify-between text-2xl font-serif text-stone-200 hover:text-[#C5A059] transition-colors"
              >
                <span>{link.label}</span>
                <span className="text-xs font-sans text-stone-500 group-hover:text-[#C5A059]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </div>

          <div className="space-y-4 pt-6 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onBookConsultation();
              }}
              className="w-full py-4 bg-[#C5A059] text-white text-xs uppercase font-medium tracking-[0.2em] flex items-center justify-center space-x-2 hover:bg-[#b59049] transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book a Consultation</span>
            </button>
            <div className="text-center text-xs text-stone-400">
              <p>{STUDIO_INFO.contact.email}</p>
              <p>{STUDIO_INFO.contact.phone}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
