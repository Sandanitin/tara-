import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import hospitalConfig from '../../config/hospitalConfig';

/**
 * ExitIntentPopup
 * Shown on desktop after 45 seconds when the user's mouse leaves the viewport top.
 * Headline: "Need Help Booking an Appointment?"
 * CTA: "Book Now" → opens main AppointmentPopup
 */
export default function ExitIntentPopup({ isVisible, onClose, onBookNow }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[9996] bg-black/40 backdrop-blur-sm hidden md:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Popup card */}
          <motion.div
            className="fixed inset-0 z-[9997] items-center justify-center hidden md:flex"
            initial={{ opacity: 0, scale: 0.88, y: -30 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: { type: 'spring', damping: 22, stiffness: 250 } }}
            exit={{ opacity: 0, scale: 0.92, y: -20, transition: { duration: 0.2 } }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-intent-title"
          >
            <div
              className="bg-white rounded-2xl shadow-popup max-w-md w-full mx-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top gradient strip */}
              <div className="h-2 bg-magenta-gradient"/>

              <div className="p-8 text-center">
                {/* Close */}
                <button
                  id="exit-intent-close"
                  onClick={onClose}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                  aria-label="Close"
                >
                  <svg className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
                </button>

                {/* Icon */}
                <div className="w-16 h-16 rounded-full bg-magenta-50 flex items-center justify-center mx-auto mb-5">
                  <svg className="w-8 h-8 text-magenta-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8"  y1="2" x2="8"  y2="6"/>
                    <line x1="3"  y1="10" x2="21" y2="10"/>
                  </svg>
                </div>

                {/* Headline */}
                <h2 id="exit-intent-title" className="text-2xl font-bold font-display text-medical-dark mb-2">
                  Need Help Booking an Appointment?
                </h2>
                <p className="text-sm text-medical-text mb-6 leading-relaxed">
                  Our specialists are available. Let us help you find the right doctor
                  and the right time — in just 60 seconds.
                </p>

                {/* Trust signals */}
                <div className="flex justify-center gap-6 mb-7">
                  {[
                    { icon: '🟢', text: '24/7 Emergency' },
                    { icon: '👨‍⚕️', text: 'Expert Doctors' },
                    { icon: '⚡', text: 'Quick Response' },
                  ].map(({ icon, text }) => (
                    <div key={text} className="flex flex-col items-center gap-1">
                      <span className="text-xl">{icon}</span>
                      <span className="text-xs text-medical-text-light font-medium">{text}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  id="exit-intent-book-btn"
                  onClick={() => { onClose(); onBookNow(); }}
                  className="
                    w-full py-4 px-6 rounded-xl font-bold text-white text-sm tracking-wide uppercase
                    bg-magenta-gradient shadow-magenta
                    hover:opacity-90 active:scale-[0.98]
                    transition-all duration-200
                  "
                >
                  📅 Book Now — It's Free
                </button>

                <p className="mt-3 text-xs text-medical-text-light">
                  No registration required · {hospitalConfig.hospitalName}
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
