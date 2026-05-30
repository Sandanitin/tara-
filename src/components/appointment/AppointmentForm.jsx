import React, { useState } from 'react';
import { validateForm, getTodayStr } from './FormValidation';
import hospitalConfig from '../../config/hospitalConfig';

const { departments, doctors } = hospitalConfig;

const inputClass = `
  w-full px-4 py-3 rounded-xl border border-medical-gray-mid
  bg-white text-medical-dark placeholder-medical-text-light
  focus:outline-none focus:ring-2 focus:ring-magenta-500 focus:border-transparent
  transition-all duration-200 text-sm font-sans
`.trim();

const labelClass = 'block text-xs font-semibold text-medical-blue uppercase tracking-wide mb-1.5';
const errorClass = 'mt-1 text-xs text-red-500 font-medium flex items-center gap-1';

function FieldError({ msg }) {
  if (!msg) return null;
  return (
    <p className={errorClass} role="alert">
      <span>⚠</span> {msg}
    </p>
  );
}

/**
 * AppointmentForm
 * Collects appointment details and sends to WhatsApp on submit.
 */
export default function AppointmentForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name:          '',
    phone:         '',
    age:           '',
    gender:        '',
    department:    '',
    doctor:        '',
    preferredDate: '',
    preferredTime: '',
    message:       '',
    consent:       false,
  });
  const [errors,     setErrors]     = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear field error on change
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      `*New Appointment Request - ${hospitalConfig.hospitalName}*`,
      '',
      `*Patient Name:* ${formData.name}`,
      `*Mobile Number:* ${formData.phone}`,
      `*Age:* ${formData.age || 'Not provided'}`,
      `*Gender:* ${formData.gender || 'Not provided'}`,
      `*Department:* ${formData.department}`,
      `*Doctor:* ${formData.doctor || 'Not Sure'}`,
      `*Preferred Date:* ${formData.preferredDate}`,
      `*Preferred Time:* ${formData.preferredTime || 'Not specified'}`,
      `*Problem/Symptoms:* ${formData.message || 'Not provided'}`,
      '',
      `_Source: Website Appointment Popup_`,
      '',
      `Please confirm the appointment slot.`,
    ];
    return lines.join('\n');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      // Scroll to first error
      const firstErrorEl = document.querySelector('[data-field-error]');
      if (firstErrorEl) firstErrorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);

    // -------------------------------------------------------
    // BACKEND INTEGRATION (Optional)
    // If hospitalConfig.apiEndpoint is set, POST to PHP/MySQL backend.
    // -------------------------------------------------------
    if (hospitalConfig.apiEndpoint) {
      try {
        await fetch(hospitalConfig.apiEndpoint, {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body:    JSON.stringify(formData),
        });
      } catch (err) {
        console.warn('Backend submission failed, continuing with WhatsApp:', err);
      }
    }

    // Build WhatsApp URL
    const message    = buildWhatsAppMessage();
    const encoded    = encodeURIComponent(message);
    const waUrl      = `https://wa.me/${hospitalConfig.whatsappNumber}?text=${encoded}`;

    // Open WhatsApp in new tab
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setSubmitting(false);
    onSuccess({ formData, waUrl });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4" aria-label="Appointment request form">
      {/* Row: Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="appt-name" className={labelClass}>Patient Name *</label>
          <input
            id="appt-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            value={formData.name}
            onChange={handleChange}
            className={inputClass}
            aria-required="true"
            aria-describedby={errors.name ? 'err-name' : undefined}
          />
          <div id="err-name" data-field-error>
            <FieldError msg={errors.name} />
          </div>
        </div>
        <div>
          <label htmlFor="appt-phone" className={labelClass}>Mobile Number *</label>
          <input
            id="appt-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            value={formData.phone}
            onChange={handleChange}
            className={inputClass}
            aria-required="true"
            aria-describedby={errors.phone ? 'err-phone' : undefined}
          />
          <div id="err-phone" data-field-error>
            <FieldError msg={errors.phone} />
          </div>
        </div>
      </div>

      {/* Row: Age + Gender */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="appt-age" className={labelClass}>Age</label>
          <input
            id="appt-age"
            name="age"
            type="number"
            min="0"
            max="120"
            placeholder="e.g. 35"
            value={formData.age}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="appt-gender" className={labelClass}>Gender</label>
          <select
            id="appt-gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* Row: Department + Doctor */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="appt-dept" className={labelClass}>Department *</label>
          <select
            id="appt-dept"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className={inputClass}
            aria-required="true"
            aria-describedby={errors.department ? 'err-dept' : undefined}
          >
            <option value="">Select department</option>
            {departments.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <div id="err-dept" data-field-error>
            <FieldError msg={errors.department} />
          </div>
        </div>
        <div>
          <label htmlFor="appt-doctor" className={labelClass}>Preferred Doctor</label>
          <select
            id="appt-doctor"
            name="doctor"
            value={formData.doctor}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select doctor</option>
            {doctors.map(doc => (
              <option key={doc} value={doc}>{doc}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Row: Date + Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="appt-date" className={labelClass}>Preferred Date *</label>
          <input
            id="appt-date"
            name="preferredDate"
            type="date"
            min={getTodayStr()}
            value={formData.preferredDate}
            onChange={handleChange}
            className={inputClass}
            aria-required="true"
            aria-describedby={errors.preferredDate ? 'err-date' : undefined}
          />
          <div id="err-date" data-field-error>
            <FieldError msg={errors.preferredDate} />
          </div>
        </div>
        <div>
          <label htmlFor="appt-time" className={labelClass}>Preferred Time</label>
          <select
            id="appt-time"
            name="preferredTime"
            value={formData.preferredTime}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select time slot</option>
            <option value="09:00 AM – 11:00 AM">09:00 AM – 11:00 AM</option>
            <option value="11:00 AM – 01:00 PM">11:00 AM – 01:00 PM</option>
            <option value="02:00 PM – 04:00 PM">02:00 PM – 04:00 PM</option>
            <option value="04:00 PM – 06:00 PM">04:00 PM – 06:00 PM</option>
            <option value="06:00 PM – 08:00 PM">06:00 PM – 08:00 PM</option>
          </select>
        </div>
      </div>

      {/* Problem / Symptoms */}
      <div>
        <label htmlFor="appt-message" className={labelClass}>Problem / Symptoms</label>
        <textarea
          id="appt-message"
          name="message"
          rows={3}
          placeholder="Briefly describe your symptoms or reason for visit..."
          value={formData.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Consent Checkbox */}
      <div className="flex items-start gap-3 bg-blue-50 rounded-xl p-3 border border-blue-100">
        <input
          id="appt-consent"
          name="consent"
          type="checkbox"
          checked={formData.consent}
          onChange={handleChange}
          className="mt-0.5 h-4 w-4 accent-magenta-600 rounded cursor-pointer flex-shrink-0"
          aria-required="true"
          aria-describedby={errors.consent ? 'err-consent' : undefined}
        />
        <label htmlFor="appt-consent" className="text-xs text-medical-text leading-relaxed cursor-pointer">
          I agree to be contacted by <strong>Tara Multispeciality Hospital</strong> through call or WhatsApp regarding my appointment.
        </label>
      </div>
      <div id="err-consent" data-field-error>
        <FieldError msg={errors.consent} />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={submitting}
        id="appt-submit-btn"
        className="
          w-full py-4 px-6 rounded-xl font-bold text-white text-sm tracking-wide uppercase
          bg-magenta-gradient shadow-magenta
          hover:opacity-90 active:scale-[0.98]
          transition-all duration-200
          disabled:opacity-60 disabled:cursor-not-allowed
          flex items-center justify-center gap-2
        "
      >
        {submitting ? (
          <>
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"/>
            </svg>
            Sending...
          </>
        ) : (
          <>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.553 4.113 1.52 5.845L0 24l6.337-1.501A11.956 11.956 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.698-.504-5.254-1.385L2 22l1.418-4.673A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
            </svg>
            Send via WhatsApp
          </>
        )}
      </button>

      <p className="text-center text-xs text-medical-text-light">
        🔒 Your information is confidential and will only be used for appointment scheduling.
      </p>
    </form>
  );
}
