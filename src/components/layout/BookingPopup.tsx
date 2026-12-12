"use client";

import { useEffect, useRef, useState } from "react";
import {
  trackPopupSubmit,
  trackWhatsAppClick,
} from "../../lib/tracking";
import EnquiryForm from "../shared/EnquiryForm";
import { CONSENT_CHANGE_EVENT, getSavedConsent } from "../../lib/consent";

export default function BookingPopup() {
  const [open, setOpen] = useState(false);
  const hasDismissedRef = useRef(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const showPopup = () => {
      if (hasDismissedRef.current) return;
      if (!getSavedConsent()) return;
      if (document.body.dataset.cookieConsentOpen === "true") return;
      if (document.body.dataset.exitIntentPopupOpen === "true") return;
      setOpen(true);
    };

    const timer = window.setTimeout(showPopup, 5000);
    const handleConsentChange = () => {
      window.setTimeout(showPopup, 1500);
    };

    window.addEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    document.body.dataset.bookingPopupOpen = "true";
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        hasDismissedRef.current = true;
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      delete document.body.dataset.bookingPopupOpen;
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open]);

  const closePopup = () => {
    hasDismissedRef.current = true;
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 px-4 py-4 backdrop-blur-sm sm:py-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closePopup();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-popup-title"
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-[28px] bg-white p-6 shadow-2xl sm:max-h-[90vh] md:p-8"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={closePopup}
          className="absolute right-5 top-5 text-2xl text-gray-400 transition hover:text-black"
          aria-label="Close booking popup"
        >
          x
        </button>

        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
            Quick Booking
          </p>

          <h2
            id="booking-popup-title"
            className="mt-3 text-3xl font-black md:text-5xl"
            style={{
              background:
                "linear-gradient(90deg, #ff6b6b 0%, #ffa500 25%, #4ecdc4 50%, #ff1493 75%, #9d4edd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Plan Your Celebration
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-gray-500">
            Fill your details and get an instant balloon decoration quotation.
          </p>
        </div>

        <div className="mt-6">
          <EnquiryForm
            page="Quick Booking Popup"
            trackingSource="booking_popup"
            submitLabel="Send Enquiry on WhatsApp"
            className="space-y-3"
            onValidSubmit={() => {
              trackPopupSubmit("booking_popup");
              trackWhatsAppClick("booking_popup_submit");
            }}
          />
        </div>
      </div>
    </div>
  );
}
