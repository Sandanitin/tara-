import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * useAppointmentPopup
 * Shared hook for controlling the appointment popup open/close state.
 * Also manages the exit-intent timer logic.
 */
export function useAppointmentPopup() {
  const [isOpen, setIsOpen]           = useState(false);
  const [showExitIntent, setShowExitIntent] = useState(false);
  const exitShownRef  = useRef(false);
  const timerRef      = useRef(null);
  const mouseLeftRef  = useRef(false);

  const openPopup  = useCallback(() => { setIsOpen(true);  setShowExitIntent(false); }, []);
  const closePopup = useCallback(() => { setIsOpen(false); }, []);
  const closeExitIntent = useCallback(() => setShowExitIntent(false), []);

  // Exit-intent: show after 45s on desktop when mouse leaves the page top
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    // Start 45-second timer
    timerRef.current = setTimeout(() => {
      mouseLeftRef.current = true; // ready to show on next mouse-leave
    }, 45000);

    const handleMouseLeave = (e) => {
      if (e.clientY <= 0 && mouseLeftRef.current && !exitShownRef.current && !isOpen) {
        exitShownRef.current = true;
        setShowExitIntent(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isOpen]);

  return { isOpen, openPopup, closePopup, showExitIntent, closeExitIntent };
}
