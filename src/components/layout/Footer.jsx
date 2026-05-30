import React from 'react';
import hospitalConfig from '../../config/hospitalConfig';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-medical-dark text-white" role="contentinfo">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-magenta-gradient flex items-center justify-center shadow-magenta">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
              </svg>
            </div>
            <div>
              <div className="font-bold font-display text-sm leading-tight">Tara Multispeciality</div>
              <div className="text-xs text-gray-400 leading-tight">Hospital</div>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-5">
            {hospitalConfig.tagline}. Providing expert medical care with compassion in Tirupati, Andhra Pradesh.
          </p>
          {/* Emergency badge */}
          <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2.5 text-xs">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"/>
            <span className="text-red-400 font-semibold">24/7 Emergency: {hospitalConfig.phoneDisplay}</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-widest text-gray-300 mb-4">Quick Links</h3>
          <ul className="space-y-2.5">
            {[
              { label: 'Home',       href: '#home' },
              { label: 'Services',   href: '#services' },
              { label: 'Our Doctors', href: '#doctors' },
              { label: 'Why Choose Us', href: '#why-us' },
              { label: 'Contact',    href: '#contact' },
            ].map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-150 flex items-center gap-2"
                >
                  <svg className="w-3 h-3 text-magenta-500 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M9 18l6-6-6-6"/></svg>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Departments */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-widest text-gray-300 mb-4">Departments</h3>
          <ul className="space-y-2.5">
            {hospitalConfig.departments.map(dept => (
              <li key={dept} className="text-sm text-gray-400 flex items-center gap-2">
                <svg className="w-3 h-3 text-magenta-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                {dept}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-widest text-gray-300 mb-4">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <svg className="w-4 h-4 text-magenta-500 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span className="text-sm text-gray-400 leading-relaxed">{hospitalConfig.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-4 h-4 text-magenta-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.72A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
              <a href={`tel:${hospitalConfig.phoneNumber1.replace(/\s|-/g, '')}`} className="text-sm text-gray-400 hover:text-white transition-colors">{hospitalConfig.phoneNumber1}</a>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-4 h-4 text-magenta-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.72A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
              <a href={`tel:${hospitalConfig.phoneNumber2.replace(/\D/g, '')}`} className="text-sm text-gray-400 hover:text-white transition-colors">{hospitalConfig.phoneNumber2}</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500 text-center">
            © {year} {hospitalConfig.hospitalName}. All rights reserved.
          </p>
          <p className="text-xs text-gray-600 text-center">
            Tirupati, Andhra Pradesh, India
          </p>
        </div>
      </div>
    </footer>
  );
}
