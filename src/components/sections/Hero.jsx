import React from 'react';
import { motion } from 'framer-motion';
import hospitalConfig from '../../config/hospitalConfig';

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
};

/**
 * Hero Section
 * Full-screen gradient hero with headline, stats, and CTA buttons.
 */
export default function Hero({ onBookAppointment }) {
  const stats = [
    { value: '10+', label: 'Years Experience' },
    { value: '5000+', label: 'Patients Treated' },
    { value: '24/7', label: 'Emergency Care' },
    { value: '2',    label: 'Expert Specialists' },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen bg-hero-gradient flex items-center overflow-hidden pt-16"
      aria-labelledby="hero-headline"
    >
      {/* Decorative background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-magenta-600/10 blur-3xl"/>
        <div className="absolute top-1/2 -left-40 w-80 h-80 rounded-full bg-blue-400/10 blur-3xl"/>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-magenta-500/8 blur-2xl"/>
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: Text content */}
          <div>
            {/* Trust badge */}
            <motion.div
              custom={0} variants={fadeUp} initial="hidden" animate="visible"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
              <span className="text-xs text-blue-100 font-semibold tracking-wide uppercase">Tirupati's Trusted Multispeciality Hospital</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              id="hero-headline"
              custom={1} variants={fadeUp} initial="hidden" animate="visible"
              className="text-4xl sm:text-5xl lg:text-6xl font-black font-display text-white leading-[1.1] mb-5"
            >
              Advanced Care,{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text"
                  style={{ backgroundImage: 'linear-gradient(135deg, #f9a8d4, #d91f8c)' }}>
                  Compassionate
                </span>
              </span>{' '}
              Healing.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              custom={2} variants={fadeUp} initial="hidden" animate="visible"
              className="text-lg text-blue-200 leading-relaxed mb-8 max-w-lg"
            >
              Expert specialists in Urology, Pediatrics, General Surgery & Emergency Care.
              Your health is in the most experienced hands.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              custom={3} variants={fadeUp} initial="hidden" animate="visible"
              className="flex flex-wrap gap-4 mb-10"
            >
              <button
                id="hero-book-btn"
                onClick={onBookAppointment}
                className="
                  px-7 py-4 rounded-xl font-bold text-white text-sm tracking-wide uppercase
                  bg-magenta-gradient shadow-magenta
                  hover:opacity-90 active:scale-[0.97]
                  transition-all duration-200 flex items-center gap-2
                "
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                Book Appointment
              </button>

              <a
                href={`tel:${hospitalConfig.phoneNumber1.replace(/\s|-/g, '')}`}
                id="hero-call-btn"
                className="
                  px-7 py-4 rounded-xl font-bold text-white text-sm tracking-wide uppercase
                  bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30
                  active:scale-[0.97] transition-all duration-200 flex items-center gap-2
                "
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.72A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
                Call Now
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              custom={4} variants={fadeUp} initial="hidden" animate="visible"
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map(({ value, label }) => (
                <div key={label} className="text-center bg-white/8 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                  <div className="text-2xl font-black font-display text-white">{value}</div>
                  <div className="text-xs text-blue-300 font-medium mt-0.5">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Floating info card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: 'easeOut' }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-popup">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-magenta-gradient mx-auto mb-3 flex items-center justify-center shadow-magenta">
                    <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                    </svg>
                  </div>
                  <h2 className="text-lg font-bold font-display text-white">Tara Multispeciality Hospital</h2>
                  <p className="text-xs text-blue-300 mt-1">{hospitalConfig.address}</p>
                </div>

                {/* Departments list */}
                <div className="space-y-3">
                  {[
                    { name: 'Urology',           icon: '🫀', color: 'bg-blue-500/20 text-blue-300' },
                    { name: 'Pediatrics',         icon: '👶', color: 'bg-pink-500/20 text-pink-300' },
                    { name: 'General Surgery',    icon: '🏥', color: 'bg-teal-500/20 text-teal-300' },
                    { name: 'General Medicine',   icon: '💊', color: 'bg-purple-500/20 text-purple-300' },
                    { name: 'Emergency Care',     icon: '🚨', color: 'bg-red-500/20 text-red-300' },
                  ].map(dept => (
                    <div key={dept.name} className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3">
                      <span className={`w-8 h-8 rounded-lg ${dept.color} flex items-center justify-center text-base flex-shrink-0`}>
                        {dept.icon}
                      </span>
                      <span className="text-sm font-semibold text-white/90">{dept.name}</span>
                      <svg className="w-4 h-4 text-white/30 ml-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                    </div>
                  ))}
                </div>

                {/* Book CTA inside card */}
                <button
                  id="hero-card-book-btn"
                  onClick={onBookAppointment}
                  className="mt-5 w-full py-3.5 rounded-xl text-sm font-bold text-white bg-magenta-gradient shadow-magenta hover:opacity-90 transition-opacity"
                >
                  Schedule Appointment →
                </button>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg"
              >
                🟢 Open Now
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80L48 69.3C96 59 192 37 288 32C384 27 480 37 576 48C672 59 768 69 864 64C960 59 1056 37 1152 32C1248 27 1344 37 1392 42L1440 48V80H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
