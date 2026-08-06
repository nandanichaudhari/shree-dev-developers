import React from 'react';
import { Phone, MessageSquare, Calendar, Sparkles } from 'lucide-react';

interface FloatingActionsProps {
  onOpenBookingModal: () => void;
  onOpenAiAssistant: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenBookingModal, onOpenAiAssistant }) => {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
      
      {/* AI Assistant Floating Button */}
      <button
        onClick={onOpenAiAssistant}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#143528] text-[#E5D2A8] text-xs font-bold shadow-xl border border-[#C8A96A] hover:scale-105 transition-all cursor-pointer group"
        title="Ask AI Project Assistant"
      >
        <Sparkles className="w-4 h-4 text-[#C8A96A] animate-pulse" />
        <span>Ask AI Assistant</span>
      </button>

      {/* WhatsApp Quick Floating Button */}
      <a
        href="https://wa.me/919876543210?text=Hello%20Shree%20Dev%20Developers,%20I%20am%20interested%20in%20your%20DTCP%20approved%20plots."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-bold shadow-xl hover:scale-105 transition-all group"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="w-4 h-4 fill-white" />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>

      {/* Book VIP Visit Floating CTA */}
      <button
        onClick={onOpenBookingModal}
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold uppercase tracking-wider shadow-2xl hover:bg-[#143528] border-2 border-[#C8A96A] hover:scale-105 transition-all"
      >
        <Calendar className="w-4 h-4 text-[#C8A96A]" />
        <span>Book Site Visit</span>
      </button>

      {/* Direct Call Floating Button */}
      <a
        href="tel:+919876543210"
        className="w-10 h-10 rounded-full bg-[#C8A96A] text-[#143528] shadow-lg flex items-center justify-center hover:bg-[#E5D2A8] transition-colors"
        title="Call Priority Desk"
      >
        <Phone className="w-5 h-5" />
      </a>

    </div>
  );
};
