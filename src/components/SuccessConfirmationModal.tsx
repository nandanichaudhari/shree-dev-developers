import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Sparkles, Copy, Check, Calendar, Phone, Share2, MapPin, X, ShieldCheck, Ticket } from 'lucide-react';

export interface SuccessDetails {
  type: 'visit' | 'inquiry' | 'brochure';
  fullName: string;
  phone: string;
  email?: string;
  projectName?: string;
  preferredDate?: string;
  preferredTime?: string;
  pickupRequired?: boolean;
  pickupLocation?: string;
  ticketId?: string;
}

interface SuccessConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  details: SuccessDetails;
}

export const SuccessConfirmationModal: React.FC<SuccessConfirmationModalProps> = ({
  isOpen,
  onClose,
  details,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const ticketId = details.ticketId || 'SD-VIP-' + Math.floor(100000 + Math.random() * 900000);

  const handleCopyTicket = () => {
    navigator.clipboard.writeText(ticketId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const text = `Hello Shree Dev Developers, I have booked a ${
      details.type === 'visit' ? 'VIP Site Visit' : 'Plot Inquiry'
    }.\nTicket ID: ${ticketId}\nName: ${details.fullName}\nProject: ${
      details.projectName || 'Dev Estates'
    }\nDate: ${details.preferredDate || 'Upcoming'} at ${details.preferredTime || '10:00 AM'}`;

    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        {/* Backdrop animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg bg-[#FCFBF8] rounded-3xl border-2 border-[#C8A96A] shadow-2xl overflow-hidden my-6 z-10"
        >
          {/* Header Banner */}
          <div className="bg-[#143528] text-[#F8F5EF] p-6 text-center relative overflow-hidden border-b border-[#C8A96A]/40">
            {/* Background luxury shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C8A96A]/15 to-transparent animate-pulse" />
            
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F8F5EF] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing animated checkmark */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-[#1E4D3A] to-[#143528] border-2 border-[#C8A96A] text-[#C8A96A] flex items-center justify-center mx-auto mb-3 shadow-xl relative"
            >
              <CheckCircle2 className="w-12 h-12 text-[#C8A96A]" />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.8, 0.3] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 rounded-full border border-[#C8A96A]/60"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C8A96A]/20 text-[#E5D2A8] text-[10px] font-extrabold uppercase tracking-widest mb-1.5 border border-[#C8A96A]/40">
                <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />
                <span>Confirmed & Secured</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {details.type === 'visit' ? 'VIP Site Visit Pass Issued' : 'Inquiry Successfully Received'}
              </h2>
            </motion.div>
          </div>

          {/* Ticket Pass Body */}
          <div className="p-6 sm:p-8 space-y-6 text-xs">
            
            {/* VIP Pass Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-5 rounded-2xl border border-[#C8A96A]/40 shadow-sm relative overflow-hidden"
            >
              {/* Decorative side notches for ticket look */}
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FCFBF8] border-r border-[#C8A96A]/40" />
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FCFBF8] border-l border-[#C8A96A]/40" />

              <div className="flex justify-between items-center pb-3 border-b border-dashed border-gray-200">
                <div className="flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-[#C8A96A]" />
                  <span className="font-bold text-[#143528] uppercase tracking-wider text-[11px]">VIP Pass ID</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-[#1E4D3A] bg-[#1E4D3A]/10 px-2.5 py-1 rounded border border-[#1E4D3A]/20">
                    {ticketId}
                  </span>
                  <button
                    onClick={handleCopyTicket}
                    className="p-1.5 rounded-md hover:bg-gray-100 text-gray-500 transition-colors"
                    title="Copy Ticket ID"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-gray-500">Guest Name:</span>
                  <strong className="text-[#202020] font-semibold">{details.fullName}</strong>
                </div>
                
                {details.projectName && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Selected Project:</span>
                    <strong className="text-[#1E4D3A] font-bold">{details.projectName}</strong>
                  </div>
                )}

                {details.preferredDate && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Date & Slot:</span>
                    <strong className="text-[#202020]">{details.preferredDate} at {details.preferredTime || '10:00 AM'}</strong>
                  </div>
                )}

                {details.pickupRequired && (
                  <div className="p-2.5 rounded-lg bg-[#1E4D3A]/5 border border-[#1E4D3A]/15 text-[11px]">
                    <span className="font-bold text-[#1E4D3A] block mb-0.5">Complimentary AC Chauffeur Assigned:</span>
                    <span className="text-gray-600">{details.pickupLocation || 'Residence Pickup'}</span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Response Timeline Reassurance */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-[#1E4D3A]/5 p-4 rounded-xl border border-[#1E4D3A]/15 flex items-start gap-3"
            >
              <ShieldCheck className="w-5 h-5 text-[#C8A96A] shrink-0 mt-0.5" />
              <div className="text-[11px] text-[#202020]/80 leading-relaxed">
                <strong className="block text-[#1E4D3A] mb-0.5 font-bold">What Happens Next?</strong>
                Our Senior Relationship Manager will contact you at <strong>{details.phone}</strong> within 30 minutes to confirm vehicle dispatch and provide guided layout documents.
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-2.5 pt-1"
            >
              <button
                onClick={handleWhatsAppShare}
                className="w-full py-3.5 rounded-xl bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#20ba5a] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Send Pass To WhatsApp</span>
              </button>

              <button
                onClick={onClose}
                className="w-full py-3.5 rounded-xl bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold uppercase tracking-wider hover:bg-[#143528] transition-all shadow-md cursor-pointer border border-[#C8A96A]/40"
              >
                Done & Return To Website
              </button>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
