import React, { useState } from 'react';
import { Project } from '../types';
import { X, Download, FileText, CheckCircle2, ShieldCheck, Mail, Phone, User, Sparkles } from 'lucide-react';

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({
  isOpen,
  onClose,
  project
}) => {
  if (!isOpen || !project) return null;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = (e: React.FormEvent) => {
    e.preventDefault();
    setDownloaded(true);
    // Simulate real file download trigger
    setTimeout(() => {
      const element = document.createElement('a');
      const file = new Blob([
        `SHREE DEV DEVELOPERS - OFFICIAL PROJECT BROCHURE\n\nProject: ${project.title}\nLocation: ${project.location}\nRERA ID: ${project.reraId}\nDTCP Approval: ${project.dtcpApprovalNo}\nStarting Price: ₹${project.startingPrice} ${project.priceUnit}\n\nThank you for downloading the official masterplan and pricing docket.\nVIP Sales Hotline: +91 98765 43210`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `${project.id}-official-brochure.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#FCFBF8] rounded-2xl border border-[#C8A96A]/40 shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-[#143528] text-[#F8F5EF] p-6 border-b border-[#C8A96A]/30 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#E5D2A8] font-bold uppercase tracking-widest mb-1">
              <Download className="w-4 h-4 text-[#C8A96A]" />
              <span>Instant Digital Kit Download</span>
            </div>
            <h2 className="font-serif text-2xl font-bold">
              {project.title} Brochure
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        {downloaded ? (
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#1E4D3A] text-[#C8A96A] flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7B8B69] block mb-1">
                Download Started
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#1E4D3A]">
                Thank You, {name}!
              </h3>
            </div>

            <p className="text-xs text-[#202020]/80 leading-relaxed">
              Your official PDF brochure docket with masterplan diagram, DTCP sanction copy, and complete plot price list has been saved to your device.
            </p>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-md bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold uppercase tracking-wider shadow-md hover:bg-[#143528]"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleDownload} className="p-6 sm:p-8 space-y-4 text-xs">
            <div className="bg-[#F8F5EF] p-4 rounded-xl border border-[#C8A96A]/30 text-xs text-[#202020]/80 leading-relaxed">
              <strong>Package Includes:</strong> High-Resolution Master Layout Diagram, DTCP Approval Sanction Deed, Complete Plot Price Sheet, and 3D Walkthrough Brochure.
            </div>

            <div>
              <label className="block font-bold text-[#202020] uppercase tracking-wider mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Radhika Sethi"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#F8F5EF] text-xs font-medium text-[#202020] p-3 rounded-md border border-black/15 focus:outline-none focus:border-[#1E4D3A]"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-[#202020] uppercase tracking-wider mb-1">
                WhatsApp Phone Number
              </label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#F8F5EF] text-xs font-medium text-[#202020] p-3 rounded-md border border-black/15 focus:outline-none focus:border-[#1E4D3A]"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-[#202020] uppercase tracking-wider mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#F8F5EF] text-xs font-medium text-[#202020] p-3 rounded-md border border-black/15 focus:outline-none focus:border-[#1E4D3A]"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-md bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold uppercase tracking-wider shadow-md hover:bg-[#143528] transition-colors border border-[#C8A96A]/40 flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 text-[#C8A96A]" />
              <span>Download Official Brochure PDF</span>
            </button>

            <div className="text-[11px] text-center text-[#7B8B69] flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96A]" />
              <span>We strictly respect your privacy. No spam guarantee.</span>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
