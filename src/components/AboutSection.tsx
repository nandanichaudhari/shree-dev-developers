import React from 'react';
import { ShieldCheck, Award, Users, Landmark, CheckCircle2, Sparkles, Building2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#FCFBF8] relative border-t border-[#C8A96A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Asset Stack */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-[#143528]">
              <img
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85"
                alt="Shree Dev Developers Headquarters"
                className="w-full h-[460px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#143528] via-transparent to-transparent opacity-70" />

              {/* Floating Leadership Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#FCFBF8]/95 backdrop-blur-md p-5 rounded-xl border border-[#C8A96A]/40 shadow-xl">
                <div className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] mb-1">
                  Our Unwavering Commitment
                </div>
                <div className="font-serif text-lg font-bold text-[#1E4D3A] mb-1">
                  "Every square yard of land we develop must be legally unassailable and engineered for generational wealth."
                </div>
                <div className="text-[11px] text-[#7B8B69] font-medium">
                  — Leadership Board, Shree Dev Developers
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E4D3A]/10 text-[#1E4D3A] text-xs font-bold uppercase tracking-widest border border-[#1E4D3A]/20">
              <Landmark className="w-4 h-4 text-[#C8A96A]" />
              <span>15+ Years Of Real Estate Excellence</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#202020] tracking-tight leading-tight">
              Turning Raw Land Into Precious Opportunities
            </h2>

            <p className="text-sm sm:text-base text-[#202020]/80 leading-relaxed font-normal">
              Founded with a mission to bring absolute trust and transparency to the Indian real estate market, <strong>Shree Dev Developers</strong> has grown into one of the most respected land development brands.
            </p>

            <p className="text-xs sm:text-sm text-[#202020]/75 leading-relaxed">
              We specialize in identifying high-growth urban expansion corridors ahead of the curve. By securing 100% legal title clearances, obtaining DTCP/RERA approvals, and laying down world-class blacktop roads with underground utilities, we convert vacant land into thriving residential communities and high-yield commercial hubs.
            </p>

            {/* Core Pillars Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#F8F5EF] border border-[#C8A96A]/30">
                <ShieldCheck className="w-6 h-6 text-[#1E4D3A] mb-2" />
                <h4 className="font-serif text-lg font-bold text-[#1E4D3A] mb-1">
                  Zero Title Risk
                </h4>
                <p className="text-xs text-[#202020]/70">
                  30-year legal search reports by senior advocate panels prior to acquisition.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F8F5EF] border border-[#C8A96A]/30">
                <Award className="w-6 h-6 text-[#1E4D3A] mb-2" />
                <h4 className="font-serif text-lg font-bold text-[#1E4D3A] mb-1">
                  Precision Infrastructure
                </h4>
                <p className="text-xs text-[#202020]/70">
                  60-ft blacktop roads, underground electrical conduits, and avenue plantations.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
