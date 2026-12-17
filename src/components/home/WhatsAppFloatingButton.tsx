import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { WHATSAPP_URL } from '@/lib/campus-info';

export default function WhatsAppFloatingButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CDPL on WhatsApp"
      className="fixed bottom-5 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-navy/40 sm:bottom-6 sm:right-6"
    >
      <FaWhatsapp className="h-8 w-8" aria-hidden="true" />
    </a>
  );
}
