import React from 'react';
import { ShieldCheck, FileCheck, Landmark, CheckCircle2, Lock, Award, Download, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { LEGAL_BLUEPRINT_POINTS } from '../data/projectsData';

interface SafeInvestmentProps {
  onDownloadLegalGuide: () => void;
  onBookSiteVisit: () => void;
}

export const SafeInvestmentSection: React.FC<SafeInvestmentProps> = ({
  onDownloadLegalGuide,
  onBookSiteVisit
}) => {
  return (
    <section id="legal-guarantee" className="py-20 md:py-28 bg-[#FCFBF8] relative border-t border-[#C8A96A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E4D3A]/10 text-[#1E4D3A] text-xs font-bold uppercase tracking-widest mb-3 border border-[#1E4D3A]/20">
            <ShieldCheck className="w-4 h-4 text-[#C8A96A]" />
            <span>Zero-Risk Land Ownership</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#202020] tracking-tight mb-4">
            The Shree Dev Safe Investment Blueprint
          </h2>
          <p className="text-sm sm:text-base text-[#202020]/75">
            We eliminate 100% of real estate risk before launching any plot project. Here is how we guarantee complete security for your hard-earned capital.
          </p>
        </div>

        {/* 6 Blueprint Pillars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {LEGAL_BLUEPRINT_POINTS.map((point, idx) => (
            <div
              key={idx}
              className="bg-white p-7 rounded-2xl border border-[#C8A96A]/25 shadow-sm hover:shadow-xl transition-all duration-300 relative group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#1E4D3A] text-[#C8A96A] flex items-center justify-center font-serif text-lg font-bold">
                  0{idx + 1}
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded bg-[#F8F5EF] text-[#1E4D3A] border border-[#C8A96A]/30">
                  {point.badge}
                </span>
              </div>

              <h3 className="font-serif text-xl font-bold text-[#202020] mb-2 group-hover:text-[#1E4D3A] transition-colors">
                {point.title}
              </h3>

              <p className="text-xs text-[#202020]/70 leading-relaxed">
                {point.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Legal Transparency Highlight Box */}
        <div className="bg-[#143528] text-[#F8F5EF] rounded-2xl p-8 sm:p-10 border-2 border-[#C8A96A]/40 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C8A96A]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E5D2A8] uppercase tracking-widest">
                <FileCheck className="w-4 h-4 text-[#C8A96A]" />
                <span>Complimentary Land Buyer Resource</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold">
                Download Our 10-Point Legal Land Verification Guide
              </h3>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-2xl">
                Are you buying land in India? Ensure you verify Mother Title deeds, DTCP sanction numbers, Encumbrance Certificates (EC), and RERA approval status before paying an advance. Download our free guide curated by senior property advocates.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#E5D2A8]">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A96A]" /> 30-Year Encumbrance Search Formula
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A96A]" /> DTCP vs Non-DTCP Checklist
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                onClick={onDownloadLegalGuide}
                className="w-full py-4 rounded-md bg-[#C8A96A] text-[#143528] text-xs font-bold uppercase tracking-wider hover:bg-[#E5D2A8] transition-colors shadow-lg flex items-center justify-center gap-2 group"
              >
                <Download className="w-4 h-4 text-[#143528] group-hover:translate-y-0.5 transition-transform" />
                <span>Download Free Verification Guide</span>
              </button>

              <button
                onClick={onBookSiteVisit}
                className="w-full py-3 rounded-md border border-white/20 text-white text-xs font-semibold uppercase tracking-wider hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <span>Schedule VIP Legal Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#C8A96A]" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
