import React, { useState } from 'react';
import { Project, VipBookingFormData } from '../types';
import { X, Calendar, Clock, Car, Phone, Mail, User, ShieldCheck, CheckCircle2, Ticket, Sparkles } from 'lucide-react';
import { SuccessConfirmationModal } from './SuccessConfirmationModal';

interface VipSiteVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  defaultProjectName?: string;
}

export const VipSiteVisitModal: React.FC<VipSiteVisitModalProps> = ({
  isOpen,
  onClose,
  projects,
  defaultProjectName = ''
}) => {
  if (!isOpen) return null;

  const [formData, setFormData] = useState<VipBookingFormData>({
    fullName: '',
    email: '',
    phone: '',
    preferredProject: defaultProjectName || projects[0]?.title || 'Dev Emerald Estates',
    preferredDate: '',
    preferredTime: '10:00 AM',
    pickupRequired: true,
    pickupLocation: '',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = 'SD-VIP-' + Math.floor(100000 + Math.random() * 900000);
    setTicketId(generatedId);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <SuccessConfirmationModal
        isOpen={true}
        onClose={() => {
          setSubmitted(false);
          onClose();
        }}
        details={{
          type: 'visit',
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          projectName: formData.preferredProject,
          preferredDate: formData.preferredDate,
          preferredTime: formData.preferredTime,
          pickupRequired: formData.pickupRequired,
          pickupLocation: formData.pickupLocation,
          ticketId: ticketId,
        }}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#FCFBF8] rounded-2xl border border-[#C8A96A]/40 shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-[#143528] text-[#F8F5EF] p-6 border-b border-[#C8A96A]/30 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#E5D2A8] font-bold uppercase tracking-widest mb-1">
              <Sparkles className="w-4 h-4 text-[#C8A96A]" />
              <span>Complimentary VIP Experience</span>
            </div>
            <h2 className="font-serif text-2xl font-bold">
              Schedule Your VIP Site Tour
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4 text-xs">
          
          {/* Preferred Project */}
          <div>
            <label className="block font-bold text-[#202020] uppercase tracking-wider mb-1">
              Select Preferred Project
            </label>
            <select
              value={formData.preferredProject}
              onChange={(e) => setFormData({ ...formData, preferredProject: e.target.value })}
              className="w-full bg-[#F8F5EF] text-xs font-medium text-[#202020] p-3 rounded-md border border-black/15 focus:outline-none focus:border-[#1E4D3A]"
              required
            >
              {projects.map((proj) => (
                <option key={proj.id} value={proj.title}>
                  {proj.title} ({proj.location})
                </option>
              ))}
            </select>
          </div>

          {/* Date & Time Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#202020] uppercase tracking-wider mb-1">
                Preferred Date
              </label>
              <input
                type="date"
                value={formData.preferredDate}
                onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                className="w-full bg-[#F8F5EF] text-xs font-medium text-[#202020] p-3 rounded-md border border-black/15 focus:outline-none focus:border-[#1E4D3A]"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-[#202020] uppercase tracking-wider mb-1">
                Preferred Time Slot
              </label>
              <select
                value={formData.preferredTime}
                onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                className="w-full bg-[#F8F5EF] text-xs font-medium text-[#202020] p-3 rounded-md border border-black/15 focus:outline-none focus:border-[#1E4D3A]"
              >
                <option value="10:00 AM">10:00 AM (Morning Slot)</option>
                <option value="01:00 PM">01:00 PM (Afternoon Slot)</option>
                <option value="04:00 PM">04:00 PM (Sunset Slot)</option>
              </select>
            </div>
          </div>

          {/* Full Name & Phone */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#202020] uppercase tracking-wider mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Vikram Sethi"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full bg-[#F8F5EF] text-xs font-medium text-[#202020] p-3 rounded-md border border-black/15 focus:outline-none focus:border-[#1E4D3A]"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-[#202020] uppercase tracking-wider mb-1">
                Phone Number (WhatsApp)
              </label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#F8F5EF] text-xs font-medium text-[#202020] p-3 rounded-md border border-black/15 focus:outline-none focus:border-[#1E4D3A]"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block font-bold text-[#202020] uppercase tracking-wider mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-[#F8F5EF] text-xs font-medium text-[#202020] p-3 rounded-md border border-black/15 focus:outline-none focus:border-[#1E4D3A]"
              required
            />
          </div>

          {/* Chauffeur Pickup Checkbox */}
          <div className="p-3 rounded-lg bg-[#1E4D3A]/5 border border-[#1E4D3A]/15 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.pickupRequired}
                onChange={(e) => setFormData({ ...formData, pickupRequired: e.target.checked })}
                className="rounded text-[#1E4D3A] focus:ring-[#1E4D3A]"
              />
              <span className="font-bold text-[#1E4D3A] flex items-center gap-1.5">
                <Car className="w-4 h-4 text-[#C8A96A]" />
                <span>Include Free VIP Chauffeur Pickup & Drop</span>
              </span>
            </label>

            {formData.pickupRequired && (
              <input
                type="text"
                placeholder="Enter Residence Address / Airport / Hotel for pickup"
                value={formData.pickupLocation}
                onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                className="w-full bg-white text-xs font-medium text-[#202020] p-2.5 rounded border border-black/15"
                required={formData.pickupRequired}
              />
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-md bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold uppercase tracking-wider shadow-md hover:bg-[#143528] transition-colors border border-[#C8A96A]/40 cursor-pointer"
            >
              Confirm VIP Site Visit Pass
            </button>
          </div>

          <div className="text-[11px] text-center text-[#7B8B69] flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96A]" />
            <span>100% Privacy Assured • Zero Pressure Consultations</span>
          </div>

        </form>

      </div>
    </div>
  );
};

