import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, ShieldCheck, Clock, MessageSquare } from 'lucide-react';
import { InquiryFormData } from '../types';
import { SuccessConfirmationModal } from './SuccessConfirmationModal';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    interest: 'Buy Residential Plot',
    budgetRange: '₹30 L - ₹60 L',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#143528] text-[#F8F5EF] relative overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute -top-40 right-0 w-96 h-96 bg-[#C8A96A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C8A96A]/15 text-[#E5D2A8] text-xs font-bold uppercase tracking-widest mb-3 border border-[#C8A96A]/30">
            <MessageSquare className="w-3.5 h-3.5 text-[#C8A96A]" />
            <span>Connect With Our VIP Advisory Desk</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-tight mb-4">
            Begin Your Land Ownership Journey Today
          </h2>
          <p className="text-sm sm:text-base text-white/70 max-w-2xl mx-auto">
            Whether you wish to inspect plot layouts in person, verify DTCP sanction copies, or discuss customized payment schedules, our team is at your service.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & Corporate HQ */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-[#1E4D3A] p-8 rounded-2xl border border-[#C8A96A]/30 shadow-xl space-y-6">
              
              <h3 className="font-serif text-2xl font-bold text-white mb-2">
                Corporate Headquarters
              </h3>

              <div className="space-y-4 text-xs text-white/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C8A96A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white mb-0.5">Shree Dev Towers</strong>
                    <span>Plot 42, Airport Gateway Boulevard, Sector 14, Prime Tech Corridor</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#C8A96A] shrink-0" />
                  <div>
                    <strong className="block text-white mb-0.5">VIP Priority Desk</strong>
                    <a href="tel:+919876543210" className="text-[#E5D2A8] font-bold text-sm hover:underline">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#C8A96A] shrink-0" />
                  <div>
                    <strong className="block text-white mb-0.5">Official Inquiries</strong>
                    <a href="mailto:invest@shreedevdevelopers.com" className="text-[#E5D2A8] hover:underline">
                      invest@shreedevdevelopers.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#C8A96A] shrink-0" />
                  <div>
                    <strong className="block text-white mb-0.5">Operating Hours</strong>
                    <span>Monday – Sunday: 9:00 AM – 7:30 PM (365 Days)</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick Connect Button */}
              <div className="pt-4 border-t border-white/10">
                <a
                  href="https://wa.me/919876543210?text=Hello%20Shree%20Dev%20Developers,%20I%20would%20like%20to%20inquire%20about%20available%20plots."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-md bg-[#C8A96A] text-[#143528] text-xs font-bold uppercase tracking-wider hover:bg-[#E5D2A8] transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat Instantly On WhatsApp</span>
                </a>
              </div>

            </div>

            {/* Map Simulation */}
            <div className="bg-[#1E4D3A] rounded-2xl overflow-hidden border border-[#C8A96A]/20 h-52 relative flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&w=1000&q=80"
                alt="Map View"
                className="w-full h-full object-cover opacity-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#143528]/60 flex flex-col items-center justify-center p-4 text-center">
                <MapPin className="w-8 h-8 text-[#C8A96A] mb-2 animate-bounce" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Shree Dev Sales Office & Experience Center
                </span>
                <span className="text-[11px] text-[#E5D2A8] mt-1">
                  Complimentary Valet Parking Available
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Lead Form */}
          <div className="lg:col-span-7 bg-[#FCFBF8] text-[#202020] p-8 sm:p-10 rounded-2xl border-2 border-[#C8A96A]/50 shadow-2xl">
            
            {submitted && (
              <SuccessConfirmationModal
                isOpen={true}
                onClose={() => setSubmitted(false)}
                details={{
                  type: 'inquiry',
                  fullName: formData.fullName,
                  phone: formData.phone,
                  email: formData.email,
                  projectName: formData.interest,
                }}
              />
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                <div className="border-b border-black/10 pb-3 mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A]">
                    Quick Callback Request
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#1E4D3A]">
                    Request Custom Plot Pricing & Masterplan
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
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

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-[#202020] uppercase tracking-wider mb-1">
                      Investment Goal
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value as any })}
                      className="w-full bg-[#F8F5EF] text-xs font-medium text-[#202020] p-3 rounded-md border border-black/15 focus:outline-none focus:border-[#1E4D3A]"
                    >
                      <option value="Buy Residential Plot">Buy Residential Villa Plot</option>
                      <option value="Buy Commercial Plot">Buy Commercial Land</option>
                      <option value="Investment Consultation">Land Appreciation Consultation</option>
                      <option value="Bulk Land Deal">Bulk / Institutional Deal</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#202020] uppercase tracking-wider mb-1">
                      Approximate Budget
                    </label>
                    <select
                      value={formData.budgetRange}
                      onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                      className="w-full bg-[#F8F5EF] text-xs font-medium text-[#202020] p-3 rounded-md border border-black/15 focus:outline-none focus:border-[#1E4D3A]"
                    >
                      <option value="₹30 L - ₹50 L">₹30 Lakhs - ₹50 Lakhs</option>
                      <option value="₹50 L - ₹1 Cr">₹50 Lakhs - ₹1 Crore</option>
                      <option value="Above ₹1 Cr">Above ₹1 Crore</option>
                    </select>
                  </div>
                </div>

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

                <div>
                  <label className="block font-bold text-[#202020] uppercase tracking-wider mb-1">
                    Specific Requirements (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Mention preferred facing (East/North), corner plot preference, or loan requirement..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#F8F5EF] text-xs font-medium text-[#202020] p-3 rounded-md border border-black/15 focus:outline-none focus:border-[#1E4D3A]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-md bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold uppercase tracking-wider shadow-md hover:bg-[#143528] transition-colors border border-[#C8A96A]/40 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#C8A96A]" />
                  <span>Submit Inquiry For Instant Priority Callback</span>
                </button>

                <div className="text-[11px] text-center text-[#7B8B69] flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96A]" />
                  <span>100% Confidential • Official Shree Dev Direct Consultation</span>
                </div>

              </form>

          </div>

        </div>

      </div>
    </section>
  );
};
