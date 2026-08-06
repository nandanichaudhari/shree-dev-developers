import React from 'react';
import { Calendar, ArrowUpRight, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenBookingModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBookingModal }) => {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-28 sm:pt-36 pb-16 md:pb-24 overflow-hidden bg-[#FCFBF8]">
      {/* Background Soft Glow & Minimal Gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#C8A96A]/10 via-[#1E4D3A]/5 to-transparent pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#C8A96A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Subheading & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-6">
            
            {/* Trust Badge Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#C8A96A]/40 text-[#1E4D3A] text-xs font-bold uppercase tracking-wider shadow-sm animate-in fade-in duration-500">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />
              <span>Shree Dev Developers • Premier Land Investments</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#202020] tracking-tight leading-[1.12]">
              Premium Plots.{' '}
              <span className="block text-[#1E4D3A] font-semibold">
                Safe Investments.
              </span>
              <span className="block gold-gradient-text font-serif italic">
                A Better Future.
              </span>
            </h1>

            {/* Subheading (Max 2 Lines) */}
            <p className="text-base sm:text-lg text-[#202020]/80 font-normal leading-relaxed max-w-xl">
              Invest in premium plots with confidence. Trusted locations, transparent deals, and long-term value.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2 w-full sm:w-auto">
              <button
                onClick={onOpenBookingModal}
                className="px-8 py-4 rounded-full bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold uppercase tracking-wider gold-glow-hover border border-[#C8A96A]/60 shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#C8A96A] group-hover:scale-110 transition-transform" />
                <span>Book a Site Visit</span>
              </button>

              <button
                onClick={scrollToProjects}
                className="px-8 py-4 rounded-full bg-white text-[#1E4D3A] text-xs font-bold uppercase tracking-wider border border-[#1E4D3A]/20 hover:border-[#1E4D3A] hover:bg-[#1E4D3A]/5 transition-all shadow-sm flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4 text-[#C8A96A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Micro Trust Indicators */}
            <div className="pt-6 border-t border-black/10 w-full flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#202020]/80 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#C8A96A]" />
                <span>100% DTCP & RERA Approved</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C8A96A]" />
                <span>Clear Title Verification</span>
              </div>
            </div>

          </div>

          {/* Right Column: Floating Luxury Image Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Luxury Frame Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#143528] animate-float">
                <img
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85"
                  alt="Shree Dev Developers Aerial Plotted Layout"
                  className="w-full h-[380px] sm:h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#143528]/80 via-transparent to-transparent" />

                {/* Floating Top Badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl border border-[#C8A96A]/40 shadow-lg text-right">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7B8B69] block">
                    Pre-Approved Plots
                  </span>
                  <span className="font-serif text-sm font-bold text-[#1E4D3A]">
                    Shree Dev Emerald City
                  </span>
                </div>

                {/* Floating Bottom Card */}
                <div className="absolute bottom-6 inset-x-6 bg-[#FCFBF8]/95 backdrop-blur-md p-4 rounded-2xl border border-[#C8A96A]/30 shadow-xl flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-[#1E4D3A] uppercase tracking-wider">
                      Prime Residential Plots
                    </div>
                    <div className="text-xs text-[#202020]/80 mt-0.5">
                      60-ft Blacktop Roads • Green Infrastructure
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[#1E4D3A] text-[#C8A96A] text-[11px] font-bold">
                    100% Clear Title
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

