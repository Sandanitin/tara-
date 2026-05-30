import React from 'react';

// Layout
import Navbar        from './components/layout/Navbar';
import Footer        from './components/layout/Footer';

// Sections
import Hero          from './components/sections/Hero';
import Services      from './components/sections/Services';
import Doctors       from './components/sections/Doctors';
import WhyChooseUs   from './components/sections/WhyChooseUs';
import Testimonials  from './components/sections/Testimonials';
import ContactSection from './components/sections/ContactSection';

// Appointment Popup System
import AppointmentPopup from './components/appointment/AppointmentPopup';
import ExitIntentPopup  from './components/common/ExitIntentPopup';
import StickyMobileCTA  from './components/common/StickyMobileCTA';
import WhatsAppButton   from './components/common/WhatsAppButton';

// Hook
import { useAppointmentPopup } from './hooks/useAppointmentPopup';

export default function App() {
  const {
    isOpen,
    openPopup,
    closePopup,
    showExitIntent,
    closeExitIntent,
  } = useAppointmentPopup();

  return (
    <>
      {/* ── Navigation ── */}
      <Navbar onBookAppointment={openPopup} />

      {/* ── Main Content ── */}
      <main>
        <Hero            onBookAppointment={openPopup} />
        <Services        onBookAppointment={openPopup} />
        <Doctors         onBookAppointment={openPopup} />
        <WhyChooseUs     onBookAppointment={openPopup} />
        <Testimonials />
        <ContactSection  onBookAppointment={openPopup} />
      </main>

      {/* ── Footer ── */}
      <Footer />

      {/* ── Appointment Popup (main modal) ── */}
      <AppointmentPopup isOpen={isOpen} onClose={closePopup} />

      {/* ── Exit-Intent Popup (desktop, 45s timer) ── */}
      <ExitIntentPopup
        isVisible={showExitIntent}
        onClose={closeExitIntent}
        onBookNow={openPopup}
      />

      {/* ── Sticky Mobile CTA Bar ── */}
      <StickyMobileCTA onBookAppointment={openPopup} />

      {/* ── Floating WhatsApp Bubble (desktop) ── */}
      <WhatsAppButton />
    </>
  );
}
