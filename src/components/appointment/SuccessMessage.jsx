import React from 'react';
import hospitalConfig from '../../config/hospitalConfig';

/**
 * SuccessMessage
 * Shown inside the popup after a successful form submission.
 * Per requirements: does NOT say "Appointment Booked Successfully" —
 * only confirms the request was received.
 */
export default function SuccessMessage({ submittedData, waUrl, onClose }) {
  const handleWhatsApp = () => {
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCall = () => {
    window.location.href = `tel:${hospitalConfig.phoneNumber1}`;
  };

  return (
    <div className="flex flex-col items-center text-center py-4 px-2 space-y-6">
      {/* Animated success icon */}
      <div className="relative">
        <div className="w-20 h-20 rounded-full bg-teal-50 flex items-center justify-center shadow-lg">
          <svg
            className="w-10 h-10 text-medical-teal"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <span className="absolute -top-1 -right-1 w-6 h-6 bg-magenta-600 rounded-full flex items-center justify-center">
          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
        </span>
      </div>

      {/* Headline */}
      <div>
        <h3 className="text-xl font-bold font-display text-medical-dark mb-2">
          Appointment Request Received!
        </h3>
        <div className="w-12 h-1 bg-magenta-gradient rounded-full mx-auto mb-4"/>
      </div>

      {/* Message */}
      <p className="text-sm text-medical-text leading-relaxed max-w-sm">
        Thank you for contacting <strong>Tara Multispeciality Hospital</strong>.
        Our team has received your appointment request and will confirm your slot
        shortly through <strong>call or WhatsApp</strong>.
      </p>

      {/* Patient details summary */}
      {submittedData && (
        <div className="w-full bg-medical-blue-soft rounded-xl p-4 text-left space-y-1.5 text-xs border border-medical-blue-mid">
          <p className="font-semibold text-medical-blue text-xs uppercase tracking-wide mb-2">Request Summary</p>
          {submittedData.name       && <Row label="Patient"    value={submittedData.name} />}
          {submittedData.department && <Row label="Department" value={submittedData.department} />}
          {submittedData.doctor     && submittedData.doctor !== 'Not Sure' && <Row label="Doctor" value={submittedData.doctor} />}
          {submittedData.preferredDate && <Row label="Date"   value={submittedData.preferredDate} />}
          {submittedData.preferredTime && <Row label="Time"   value={submittedData.preferredTime} />}
        </div>
      )}

      {/* Important notice */}
      <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3 text-left">
        <span className="text-amber-500 text-base flex-shrink-0 mt-0.5">ℹ</span>
        <p className="text-xs text-amber-800 leading-relaxed">
          Your appointment is <strong>not yet confirmed</strong>. Our team will contact you
          to verify and confirm the slot. For urgent care, please call us directly.
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="w-full space-y-3">
        <button
          id="success-whatsapp-btn"
          onClick={handleWhatsApp}
          className="
            w-full py-3.5 px-6 rounded-xl font-bold text-white text-sm
            bg-[#25D366] hover:bg-[#1ebe5d] active:scale-[0.98]
            transition-all duration-200 flex items-center justify-center gap-2 shadow-md
          "
        >
          <WhatsAppIcon />
          Chat on WhatsApp
        </button>

        <button
          id="success-call-btn"
          onClick={handleCall}
          className="
            w-full py-3.5 px-6 rounded-xl font-bold text-white text-sm
            bg-medical-blue hover:bg-blue-800 active:scale-[0.98]
            transition-all duration-200 flex items-center justify-center gap-2 shadow-md
          "
        >
          <PhoneIcon />
          Call Hospital — {hospitalConfig.phoneDisplay}
        </button>

        <button
          id="success-close-btn"
          onClick={onClose}
          className="
            w-full py-3 px-6 rounded-xl font-semibold text-medical-text-light text-sm
            bg-medical-gray hover:bg-medical-gray-mid
            transition-all duration-200 border border-medical-gray-mid
          "
        >
          Close
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-medical-blue-light font-semibold w-20 flex-shrink-0">{label}:</span>
      <span className="text-medical-dark font-medium">{value}</span>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.553 4.113 1.52 5.845L0 24l6.337-1.501A11.956 11.956 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.698-.504-5.254-1.385L2 22l1.418-4.673A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.72A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
    </svg>
  );
}
