// =============================================================
// HOSPITAL CONFIGURATION FILE
// Update this file to change hospital contact details.
// This is the SINGLE source of truth for all contact numbers.
// =============================================================

const hospitalConfig = {
  // -------------------------------------------------------
  // CONTACT NUMBERS
  // ⚠️  UPDATE WHATSAPP NUMBER before launch!
  // Format: country code + number, no spaces or dashes
  // Example: "919160006222" for +91 91600 06222
  // -------------------------------------------------------
  whatsappNumber: "919160006222",   // <-- UPDATE before launch
  phoneNumber1:   "+91 91600-06222",
  phoneNumber2:   "0877-22-70900",
  phoneDisplay:   "91600-06222",

  // -------------------------------------------------------
  // HOSPITAL DETAILS
  // -------------------------------------------------------
  hospitalName:    "Tara Multispeciality Hospital",
  tagline:         "Advanced Care. Compassionate Healing.",
  address:         "Tirupati, Andhra Pradesh, India",
  email:           "info@tarahospital.in",  // update if available
  emergencyLine:   "+91 91600-06222",
  hours:           "24/7 Emergency Care Available",

  // -------------------------------------------------------
  // DEPARTMENTS
  // -------------------------------------------------------
  departments: [
    "Urology",
    "Pediatrics",
    "General Surgery",
    "General Medicine",
    "Emergency",
  ],

  // -------------------------------------------------------
  // DOCTORS
  // -------------------------------------------------------
  doctors: [
    "Dr. Kasi Viswanath Gali",
    "Dr. Pavani Mundluru",
    "Not Sure",
  ],

  // -------------------------------------------------------
  // SOCIAL LINKS (update as needed)
  // -------------------------------------------------------
  socialLinks: {
    facebook:  "https://facebook.com",
    instagram: "https://instagram.com",
    youtube:   "https://youtube.com",
  },

  // -------------------------------------------------------
  // BACKEND API ENDPOINT (optional)
  // If you integrate PHP/MySQL backend, set this URL.
  // Example: "https://yourdomain.com/api/appointments.php"
  // Leave empty string "" to use WhatsApp-only mode.
  // -------------------------------------------------------
  apiEndpoint: "",
};

export default hospitalConfig;
