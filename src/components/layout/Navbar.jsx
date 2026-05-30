import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import hospitalConfig from '../../config/hospitalConfig';

/**
 * Navbar
 * Sticky navigation with transparent-to-solid scroll behavior.
 * Book Appointment CTA triggers the popup via onBookAppointment prop.
 */
export default function Navbar({ onBookAppointment }) {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home',       href: '#home' },
    { label: 'Services',   href: '#services' },
    { label: 'Doctors',    href: '#doctors' },
    { label: 'Why Us',     href: '#why-us' },
    { label: 'Contact',    href: '#contact' },
  ];

  const scrollTo = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-[9000]
        transition-all duration-300 ease-out
        ${scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-gray-100'
          : 'bg-transparent'}
      `}
      role="banner"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
          className="flex items-center gap-3 flex-shrink-0"
          aria-label="Tara Multispeciality Hospital — Home"
        >
          <div className="w-9 h-9 rounded-xl bg-magenta-gradient shadow-magenta flex items-center justify-center">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
            </svg>
          </div>
          <div className="hidden sm:block">
            <div className={`font-bold font-display text-sm leading-tight transition-colors duration-300 ${scrolled ? 'text-medical-dark' : 'text-white'}`}>
              Tara Multispeciality
            </div>
            <div className={`text-xs leading-tight transition-colors duration-300 ${scrolled ? 'text-medical-text-light' : 'text-blue-200'}`}>
              Hospital
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
              className={`
                px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                hover:bg-white/10
                ${scrolled ? 'text-medical-text hover:bg-gray-100 hover:text-medical-blue' : 'text-white/90 hover:text-white'}
              `}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Book Appointment CTA (desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${hospitalConfig.phoneNumber1.replace(/\s|-/g, '')}`}
            className={`text-xs font-semibold flex items-center gap-1.5 transition-colors duration-200 ${scrolled ? 'text-medical-blue' : 'text-white/80 hover:text-white'}`}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.72A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
            {hospitalConfig.phoneDisplay}
          </a>
          <button
            id="nav-book-btn"
            onClick={onBookAppointment}
            className="
              px-5 py-2.5 rounded-xl text-sm font-bold text-white
              bg-magenta-gradient shadow-magenta
              hover:opacity-90 active:scale-[0.97]
              transition-all duration-200 whitespace-nowrap
            "
          >
            Book Appointment
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          id="nav-menu-toggle"
          className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-medical-dark hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
          ) : (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t border-gray-100 shadow-card"
        >
          <div className="px-4 py-3 space-y-1">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                className="block px-4 py-3 rounded-xl text-sm font-medium text-medical-text hover:bg-medical-blue-soft hover:text-medical-blue transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 pb-1">
              <button
                id="nav-mobile-book-btn"
                onClick={() => { setMenuOpen(false); onBookAppointment(); }}
                className="
                  w-full py-3.5 px-6 rounded-xl text-sm font-bold text-white
                  bg-magenta-gradient shadow-magenta
                  hover:opacity-90 transition-all duration-200
                "
              >
                📅 Book Appointment
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}
