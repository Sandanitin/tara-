import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AppointmentForm from './AppointmentForm';
import SuccessMessage from './SuccessMessage';

const backdropVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden:  { opacity: 0, y: 60, scale: 0.94 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: 'spring', damping: 26, stiffness: 280, duration: 0.45 },
  },
  exit: {
    opacity: 0, y: 40, scale: 0.96,
    transition: { duration: 0.22, ease: 'easeIn' },
  },
};

/**
 * AppointmentPopup
 * The main modal that wraps AppointmentForm and SuccessMessage.
 * Controlled by isOpen / onClose props passed from parent.
 */
export default function AppointmentPopup({ isOpen, onClose }) {
  const [submitted, setSubmitted]     = useState(false);
  const [submission, setSubmission]   = useState(null);

  // Reset form state when popup opens
  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setSubmission(null);
    }
  }, [isOpen]);

  // Prevent body scroll when popup is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  const handleSuccess = ({ formData, waUrl }) => {
    setSubmission({ formData, waUrl });
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setSubmission(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="appt-popup-title"
          >
            <motion.div
              key="modal"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="
                relative w-full max-w-lg max-h-[92vh] overflow-y-auto
                bg-white rounded-2xl shadow-popup
                flex flex-col
              "
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="sticky top-0 z-10 bg-hero-gradient text-white px-6 pt-6 pb-5 rounded-t-2xl flex-shrink-0">
                {/* Close button */}
                <button
                  id="appt-popup-close"
                  onClick={handleClose}
                  className="
                    absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20
                    flex items-center justify-center text-white
                    hover:bg-white/30 transition-colors duration-150
                  "
                  aria-label="Close appointment popup"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
                </button>

                {/* Logo/Title area */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-magenta-600 flex items-center justify-center shadow-magenta flex-shrink-0">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                      <polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-blue-200 uppercase tracking-widest font-semibold">Tara Multispeciality Hospital</p>
                    <h2 id="appt-popup-title" className="text-lg font-bold font-display leading-tight">
                      {submitted ? 'Request Submitted' : 'Book an Appointment'}
                    </h2>
                  </div>
                </div>

                {/* Trust badge */}
                {!submitted && (
                  <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2 backdrop-blur-sm">
                    <span className="text-green-300 text-sm">🟢</span>
                    <span className="text-xs text-blue-100 font-medium">24/7 Emergency Care Available</span>
                    <span className="ml-auto text-xs text-blue-200">Tirupati, AP</span>
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="flex-1 p-6">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{   opacity: 0, x: -30 }}
                      transition={{ duration: 0.28 }}
                    >
                      <SuccessMessage
                        submittedData={submission?.formData}
                        waUrl={submission?.waUrl}
                        onClose={handleClose}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{   opacity: 0, x: 30 }}
                      transition={{ duration: 0.28 }}
                    >
                      <p className="text-xs text-medical-text-light mb-4">
                        Fill in the details below and our team will confirm your appointment slot via call or WhatsApp.
                        <span className="text-magenta-600 font-semibold"> * Required fields</span>
                      </p>
                      <AppointmentForm onSuccess={handleSuccess} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
