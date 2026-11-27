import React from 'react';
import { MessageCircle } from 'lucide-react';
import { brandConfig } from '../config/brandConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

/**
 * Accessible floating WhatsApp button for general customer enquiries across all pages.
 */
export const FloatingWhatsApp: React.FC = () => {
  const enquiryUrl = buildWhatsAppUrl(brandConfig.whatsapp.generalEnquiryMessage);

  return (
    <a
      href={enquiryUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GC ZOBO on WhatsApp for enquiries"
      title={`WhatsApp GC ZOBO (${brandConfig.whatsapp.displayNumber})`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 sm:px-4 sm:py-3 rounded-full bg-[#173D2B] hover:bg-[#112E20] text-[#F8F4EB] border border-[#C6A15B] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 text-[#E3C98F] shrink-0" strokeWidth={2} />
      <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.1em] text-[#E3C98F] whitespace-nowrap">
        WhatsApp Enquiry
      </span>
    </a>
  );
};
