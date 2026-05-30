import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import hospitalConfig from '../../config/hospitalConfig';

export default function ContactSection({ onBookAppointment }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const contactItems = [
    {
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      label: 'Address',
      value: hospitalConfig.address,
      href: 'https://maps.google.com/?q=Tirupati+Andhra+Pradesh',
      linkLabel: 'View on Map →',
    },
    {
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.72A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
        </svg>
      ),
      label: 'Phone 1',
      value: hospitalConfig.phoneNumber1,
      href: `tel:${hospitalConfig.phoneNumber1.replace(/\s|-/g, '')}`,
      linkLabel: 'Call Now →',
    },
    {
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.72A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
        </svg>
      ),
      label: 'Phone 2',
      value: hospitalConfig.phoneNumber2,
      href: `tel:${hospitalConfig.phoneNumber2.replace(/\D/g, '')}`,
      linkLabel: 'Call Now →',
    },
    {
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      label: 'Emergency Hours',
      value: hospitalConfig.hours,
      href: null,
      linkLabel: null,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-white" ref={ref} aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-magenta-600 bg-magenta-50 px-4 py-1.5 rounded-full mb-4">
            Get In Touch
          </span>
          <h2 id="contact-heading" className="text-3xl sm:text-4xl font-black font-display text-medical-dark mb-4">
            Contact Tara Hospital
          </h2>
          <p className="text-base text-medical-text max-w-xl mx-auto">
            We're here to help. Reach out to us for appointments, queries, or emergency care.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-4"
          >
            {contactItems.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 bg-medical-gray rounded-2xl p-5 border border-medical-gray-mid hover:shadow-card transition-shadow duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-medical-blue-soft text-medical-blue flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wide text-medical-text-light mb-0.5">{item.label}</p>
                  <p className="text-sm font-semibold text-medical-dark break-words">{item.value}</p>
                  {item.href && (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-xs text-magenta-600 hover:text-magenta-700 font-semibold mt-1 inline-block hover:underline"
                    >
                      {item.linkLabel}
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* Emergency alert */}
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-500 text-white flex items-center justify-center flex-shrink-0 text-lg">
                🚨
              </div>
              <div>
                <p className="text-sm font-bold text-red-700 mb-1">Medical Emergency?</p>
                <p className="text-xs text-red-600 mb-3">Do not delay. Call us immediately for 24/7 emergency assistance.</p>
                <a
                  href={`tel:${hospitalConfig.phoneNumber1.replace(/\s|-/g, '')}`}
                  id="contact-emergency-call"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-500 text-white text-xs font-bold rounded-xl hover:bg-red-600 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.72A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
                  Call Emergency Line
                </a>
              </div>
            </div>
          </motion.div>

          {/* Appointment CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-hero-gradient rounded-3xl p-8 text-white relative overflow-hidden"
          >
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-magenta-600/15 blur-2xl pointer-events-none"/>

            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-magenta-gradient flex items-center justify-center mb-6 shadow-magenta">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              </div>

              <h3 className="text-2xl font-black font-display mb-3">
                Book Your Appointment Today
              </h3>
              <p className="text-blue-200 text-sm leading-relaxed mb-6">
                Getting the right healthcare is just a click away. Fill out our quick appointment
                form and our team will confirm your slot via call or WhatsApp.
              </p>

              <ul className="space-y-2.5 mb-7">
                {[
                  'No long waiting queues',
                  'Experienced specialist doctors',
                  '24/7 emergency support',
                  'Confirmation via WhatsApp',
                ].map(pt => (
                  <li key={pt} className="flex items-center gap-2 text-sm text-blue-100">
                    <svg className="w-4 h-4 text-green-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    {pt}
                  </li>
                ))}
              </ul>

              <button
                id="contact-book-btn"
                onClick={onBookAppointment}
                className="
                  w-full py-4 px-6 rounded-xl font-bold text-white text-sm tracking-wide uppercase
                  bg-magenta-gradient shadow-magenta
                  hover:opacity-90 active:scale-[0.97]
                  transition-all duration-200
                "
              >
                📅 Book Appointment Now
              </button>

              <div className="mt-4 flex items-center justify-center gap-2">
                <svg className="w-3.5 h-3.5 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                <span className="text-xs text-blue-300">Free consultation enquiry · No commitment</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10 rounded-2xl overflow-hidden border border-medical-gray-mid shadow-card h-64 bg-medical-gray flex items-center justify-center"
        >
          <div className="text-center">
            <div className="text-4xl mb-2">📍</div>
            <p className="text-sm font-semibold text-medical-dark">Tara Multispeciality Hospital</p>
            <p className="text-xs text-medical-text-light mb-3">Tirupati, Andhra Pradesh, India</p>
            <a
              href="https://maps.google.com/?q=Tara+Multispeciality+Hospital+Tirupati"
              target="_blank"
              rel="noopener noreferrer"
              id="contact-map-link"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-medical-blue text-white text-xs font-bold rounded-xl hover:bg-blue-800 transition-colors"
            >
              Open in Google Maps →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
