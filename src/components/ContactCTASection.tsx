import React from 'react';
import { Calendar, MessageSquare, PhoneCall } from 'lucide-react';

interface ContactCTAProps {
  onOpenBookingModal: () => void;
}

export const ContactCTASection: React.FC<ContactCTAProps> = ({ onOpenBookingModal }) => {
  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    'Hello Shree Dev Developers, I am interested in exploring available plots. Please share details and arrange a site visit.'
  )}`;

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#143528] text-[#FCFBF8] relative overflow-hidden">
      {/* Background Decorative Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8A96A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#1E4D3A] rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-3">
          Take The First Step Today
        </span>

        {/* Heading */}
        <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#FCFBF8] mb-4">
          Ready to Invest in Your Future?
        </h2>

        {/* Subheading */}
        <p className="text-base sm:text-lg text-[#E5D2A8] font-normal max-w-2xl mx-auto mb-10 leading-relaxed">
          Let's help you find the right plot with confidence.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <button
            onClick={onOpenBookingModal}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C8A96A] text-[#143528] text-xs font-bold uppercase tracking-wider hover:bg-[#E5D2A8] transition-all duration-300 shadow-xl flex items-center justify-center gap-2.5 cursor-pointer group"
          >
            <Calendar className="w-4 h-4 text-[#143528] group-hover:scale-110 transition-transform" />
            <span>Book a Site Visit</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 text-[#FCFBF8] text-xs font-bold uppercase tracking-wider border border-[#C8A96A]/40 hover:bg-[#C8A96A] hover:text-[#143528] hover:border-[#C8A96A] transition-all duration-300 shadow-lg flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-[#25D366]" />
            <span>Contact on WhatsApp</span>
          </a>
        </div>

        {/* Hotline Note */}
        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-[#E5D2A8]">
          <PhoneCall className="w-3.5 h-3.5 text-[#C8A96A]" />
          <span>Need immediate assistance? Call sales desk: <strong>+91 98765 43210</strong></span>
        </div>

      </div>
    </section>
  );
};
