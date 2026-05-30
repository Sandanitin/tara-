import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const reasons = [
  {
    icon: '🏆',
    title: 'Experienced Specialists',
    desc: 'Our doctors bring years of clinical expertise and have treated thousands of patients with successful outcomes.',
    stat: '10+ Years',
    statLabel: 'Combined Expertise',
  },
  {
    icon: '⚡',
    title: '24/7 Emergency Care',
    desc: 'Round-the-clock emergency services with rapid response. We are always ready when you need us most.',
    stat: '24/7',
    statLabel: 'Always Available',
  },
  {
    icon: '🔬',
    title: 'Advanced Technology',
    desc: 'State-of-the-art medical equipment and modern diagnostic tools for accurate and timely diagnosis.',
    stat: 'Latest',
    statLabel: 'Medical Equipment',
  },
  {
    icon: '❤️',
    title: 'Patient-First Approach',
    desc: 'Every patient is treated with dignity, respect, and personalised care. Your comfort is our priority.',
    stat: '5000+',
    statLabel: 'Patients Served',
  },
  {
    icon: '💰',
    title: 'Affordable Care',
    desc: 'Quality healthcare should not be a luxury. We offer transparent pricing and accept major insurance plans.',
    stat: 'Fair',
    statLabel: 'Transparent Pricing',
  },
  {
    icon: '📍',
    title: 'Convenient Location',
    desc: 'Centrally located in Tirupati with easy accessibility and ample parking for patients and visitors.',
    stat: 'Tirupati',
    statLabel: 'Andhra Pradesh',
  },
];

export default function WhyChooseUs({ onBookAppointment }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="why-us" className="py-24 bg-white" ref={ref} aria-labelledby="why-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-magenta-600 bg-magenta-50 px-4 py-1.5 rounded-full mb-4">
            Why Tara Hospital
          </span>
          <h2 id="why-heading" className="text-3xl sm:text-4xl font-black font-display text-medical-dark mb-4">
            The Tara Difference
          </h2>
          <p className="text-base text-medical-text max-w-2xl mx-auto leading-relaxed">
            We combine clinical excellence with compassionate care to deliver
            an exceptional healthcare experience for every patient.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {reasons.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.55, ease: 'easeOut' }}
              className="
                group relative bg-card-gradient border border-medical-gray-mid rounded-2xl p-6
                hover:shadow-card hover:-translate-y-1 transition-all duration-300
              "
            >
              {/* Stat badge */}
              <div className="absolute top-4 right-4 text-right">
                <div className="text-lg font-black font-display text-magenta-600">{item.stat}</div>
                <div className="text-xs text-medical-text-light">{item.statLabel}</div>
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-medical-blue-soft flex items-center justify-center text-2xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-base font-bold font-display text-medical-dark mb-2">{item.title}</h3>
              <p className="text-sm text-medical-text leading-relaxed">{item.desc}</p>

              {/* Hover accent line */}
              <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-magenta-gradient rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="relative overflow-hidden bg-hero-gradient rounded-3xl p-10 text-center"
        >
          {/* Decorative orbs */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-magenta-600/15 blur-3xl pointer-events-none"/>
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-blue-400/10 blur-2xl pointer-events-none"/>

          <div className="relative">
            <h3 className="text-2xl sm:text-3xl font-black font-display text-white mb-3">
              Ready to Experience Better Healthcare?
            </h3>
            <p className="text-blue-200 text-sm mb-7 max-w-lg mx-auto">
              Book an appointment today and take the first step toward your health journey with Tara Multispeciality Hospital.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                id="why-us-book-btn"
                onClick={onBookAppointment}
                className="
                  px-8 py-4 rounded-xl font-bold text-white text-sm tracking-wide uppercase
                  bg-magenta-gradient shadow-magenta
                  hover:opacity-90 active:scale-[0.97]
                  transition-all duration-200
                "
              >
                📅 Book Appointment
              </button>
              <a
                href="tel:+919160006222"
                id="why-us-call-btn"
                className="
                  px-8 py-4 rounded-xl font-bold text-white text-sm tracking-wide uppercase
                  bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30
                  active:scale-[0.97] transition-all duration-200
                "
              >
                📞 Call Us Now
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
