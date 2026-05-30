/**
 * FormValidation.js
 * Pure validation functions for the appointment form.
 */

/**
 * Validates an Indian mobile number.
 * Must be exactly 10 digits and start with 6, 7, 8, or 9.
 */
export function validatePhone(phone) {
  const cleaned = phone.replace(/\D/g, '');
  // Allow with or without country code (91)
  const number = cleaned.startsWith('91') && cleaned.length === 12
    ? cleaned.slice(2)
    : cleaned;
  return /^[6-9]\d{9}$/.test(number);
}

/**
 * Validates that a name is at least 2 characters.
 */
export function validateName(name) {
  return name.trim().length >= 2;
}

/**
 * Validates the preferred date is today or in the future.
 */
export function validateDate(dateStr) {
  if (!dateStr) return false;
  const today   = new Date();
  today.setHours(0, 0, 0, 0);
  const selected = new Date(dateStr);
  return selected >= today;
}

/**
 * Returns today's date as YYYY-MM-DD string (for min date attribute).
 */
export function getTodayStr() {
  const today = new Date();
  const yyyy  = today.getFullYear();
  const mm    = String(today.getMonth() + 1).padStart(2, '0');
  const dd    = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Validates the full form and returns { isValid, errors }.
 */
export function validateForm(formData) {
  const errors = {};

  if (!validateName(formData.name)) {
    errors.name = 'Please enter a valid patient name (at least 2 characters).';
  }

  if (!validatePhone(formData.phone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!formData.department) {
    errors.department = 'Please select a department.';
  }

  if (!validateDate(formData.preferredDate)) {
    errors.preferredDate = 'Please select a valid appointment date (today or later).';
  }

  if (!formData.consent) {
    errors.consent = 'Please agree to be contacted to proceed.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
