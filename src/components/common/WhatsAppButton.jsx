import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import hospitalConfig from '../../config/hospitalConfig';

/**
 * WhatsAppButton
 * Floating WhatsApp bubble on desktop (bottom-right corner).
 * Shows a tooltip on hover.
 */
export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  const handleClick = () => {
    const msg = encodeURIComponent(
      `Hello Tara Multispeciality Hospital! I would like to enquire about an appointment. Please assist me.`
    );
    window.open(
      `https://wa.me/${hospitalConfig.whatsappNumber}?text=${msg}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9980] hidden md:flex flex-col items-end gap-2">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{   opacity: 0, x: 10, scale: 0.9 }}
            className="bg-white text-medical-dark text-xs font-semibold px-3 py-2 rounded-xl shadow-card border border-gray-100 whitespace-nowrap"
          >
            💬 Chat with us on WhatsApp
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bubble */}
      <motion.button
        id="whatsapp-float-btn"
        onClick={handleClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="
          w-14 h-14 rounded-full
          bg-[#25D366] hover:bg-[#1ebe5d]
          shadow-[0_4px_20px_rgba(37,211,102,0.45)]
          flex items-center justify-center
          transition-colors duration-200
        "
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.122.553 4.113 1.52 5.845L0 24l6.337-1.501A11.956 11.956 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.698-.504-5.254-1.385L2 22l1.418-4.673A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>

        {/* Pulse ring */}
        <span className="absolute w-14 h-14 rounded-full bg-[#25D366] opacity-30 animate-ping"/>
      </motion.button>
    </div>
  );
}
