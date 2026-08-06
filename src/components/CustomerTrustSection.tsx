import React from 'react';
import { CheckCircle2, ShieldCheck, Award, HeartHandshake, Eye } from 'lucide-react';

export const CustomerTrustSection: React.FC = () => {
  const trustPillars = [
    {
      title: '15+ Years of Commitment',
      desc: 'Proven track record of developing premium plots with uncompromising quality.',
    },
    {
      title: 'Genuine Guidance',
      desc: 'Honest legal and financial consultations tailored to your long-term wealth goals.',
    },
    {
      title: 'Transparent Dealings',
      desc: 'Fixed pricing model with zero hidden charges or unexpected legal surprises.',
    },
    {
      title: 'Customer-First Approach',
      desc: 'Comprehensive post-purchase assistance including registration and fencing support.',
    },
  ];

  const genuineMetrics = [
    { label: 'Industry Experience', val: '15+ Years' },
    { label: 'Clear Title Guarantee', val: '100%' },
    { label: 'Satisfied Plot Owners', val: '5,000+' },
    { label: 'On-Time Layout Delivery', val: '100%' },
  ];

  return (
    <section id="trust" className="py-20 md:py-24 bg-[#FCFBF8] relative border-t border-[#C8A96A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Trust Badges & Metrics */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#143528] text-[#F8F5EF] p-8 rounded-3xl border border-[#C8A96A]/40 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C8A96A]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center gap-2 text-[#C8A96A] text-xs font-bold uppercase tracking-widest mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Trust Assurance</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-normal leading-snug mb-6">
                Invest With Complete Peace Of Mind
              </h3>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                {genuineMetrics.map((m, idx) => (
                  <div key={idx} className="bg-white/5 p-3.5 rounded-xl border border-white/10">
                    <div className="font-serif text-2xl font-bold text-[#E5D2A8]">
                      {m.val}
                    </div>
                    <div className="text-[11px] text-white/70 font-medium mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: 4 Trust Pillars with Check Icons */}
          <div className="lg:col-span-7 space-y-6">
            
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
                Built On Integrity
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#202020] tracking-tight">
                Your Trust Is Our Foundation
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 pt-2">
              {trustPillars.map((pillar, idx) => (
                <div 
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-[#C8A96A]/20 shadow-sm flex items-start gap-3.5 hover:border-[#C8A96A]/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-[#1E4D3A]/10 text-[#1E4D3A] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-[#C8A96A]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#202020] mb-1">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-[#202020]/75 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
