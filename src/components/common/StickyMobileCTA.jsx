import React from 'react';
import { motion } from 'framer-motion';
import hospitalConfig from '../../config/hospitalConfig';

/**
 * StickyMobileCTA
 * Fixed bottom bar visible only on mobile (hidden on md+).
 * Three action buttons: Call | WhatsApp | Book Appointment
 */
export default function StickyMobileCTA({ onBookAppointment }) {
  const handleCall = () => {
    window.location.href = `tel:${hospitalConfig.phoneNumber1.replace(/\s|-/g, '')}`;
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hello Tara Multispeciality Hospital, I would like to book an appointment. Please assist me.`
    );
    window.open(`https://wa.me/${hospitalConfig.whatsappNumber}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      className="
        fixed bottom-0 left-0 right-0 z-[9990]
        md:hidden
        flex items-stretch
        shadow-[0_-4px_24px_rgba(15,22,40,0.18)]
      "
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1.5, type: 'spring', damping: 22, stiffness: 200 }}
    >
      {/* Call */}
      <button
        id="sticky-call-btn"
        onClick={handleCall}
        className="
          flex-1 flex flex-col items-center justify-center gap-1
          bg-medical-blue text-white
          py-3 px-2 text-xs font-semibold
          active:brightness-90 transition-all duration-150
        "
        aria-label={`Call ${hospitalConfig.phoneDisplay}`}
      >
        <PhoneIcon />
        <span>Call</span>
      </button>

      {/* WhatsApp */}
      <button
        id="sticky-whatsapp-btn"
        onClick={handleWhatsApp}
        className="
          flex-1 flex flex-col items-center justify-center gap-1
          bg-[#25D366] text-white
          py-3 px-2 text-xs font-semibold
          active:brightness-90 transition-all duration-150
          border-x border-white/20
        "
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon />
        <span>WhatsApp</span>
      </button>

      {/* Book Appointment */}
      <button
        id="sticky-book-btn"
        onClick={onBookAppointment}
        className="
          flex-1 flex flex-col items-center justify-center gap-1
          bg-magenta-600 text-white
          py-3 px-2 text-xs font-semibold
          active:brightness-90 transition-all duration-150
        "
        aria-label="Book an Appointment"
      >
        <CalendarIcon />
        <span>Book</span>
      </button>
    </motion.div>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.72A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.122.553 4.113 1.52 5.845L0 24l6.337-1.501A11.956 11.956 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.698-.504-5.254-1.385L2 22l1.418-4.673A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8"  y1="2" x2="8"  y2="6"/>
      <line x1="3"  y1="10" x2="21" y2="10"/>
    </svg>
  );
}
