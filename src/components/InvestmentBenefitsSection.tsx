import React from 'react';
import { TrendingUp, Building2, ShieldCheck, Gem, ArrowUpRight } from 'lucide-react';

export const InvestmentBenefitsSection: React.FC = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: 'High Growth Potential',
      tagline: 'Rapid Land Capitalization',
      detail: 'Located directly along strategic arterial highways and upcoming commercial growth corridors.',
    },
    {
      icon: Building2,
      title: 'Future Development',
      tagline: 'Infrastructure Expansion',
      detail: 'Surrounded by proposed IT parks, ring roads, and national industrial zones.',
    },
    {
      icon: ShieldCheck,
      title: 'Secure Documentation',
      tagline: '100% Legal Certainty',
      detail: 'DTCP/RERA certified layouts with clear title deeds and bank approval compatibility.',
    },
    {
      icon: Gem,
      title: 'Long-Term Value',
      tagline: 'Generational Asset',
      detail: 'Freehold ownership offering generational security and stable passive appreciation.',
    },
  ];

  return (
    <section id="investment-benefits" className="py-20 md:py-24 bg-[#F8F5EF] relative border-t border-[#C8A96A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            Strategic Value Analysis
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#202020] tracking-tight">
            Investment Benefits
          </h2>
          <p className="text-xs text-[#202020]/75 mt-2">
            Why land ownership with Shree Dev Developers outperforms traditional asset classes
          </p>
          <div className="w-12 h-0.5 bg-[#C8A96A] mx-auto mt-4" />
        </div>

        {/* Benefits Grid Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div
                key={idx}
                className="bg-white p-7 rounded-2xl border border-[#C8A96A]/20 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F8F5EF] text-[#1E4D3A] flex items-center justify-center border border-[#C8A96A]/30 group-hover:bg-[#1E4D3A] group-hover:text-[#C8A96A] transition-colors">
                      <Icon className="w-5 h-5 stroke-[1.75]" />
                    </div>
                    <span className="text-[10px] font-bold text-[#C8A96A] uppercase tracking-wider bg-[#F8F5EF] px-2.5 py-1 rounded-full border border-[#C8A96A]/20">
                      {benefit.tagline}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[#202020] mb-2 group-hover:text-[#1E4D3A] transition-colors">
                    {benefit.title}
                  </h3>

                  <p className="text-xs text-[#202020]/75 leading-relaxed">
                    {benefit.detail}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-black/5 flex items-center justify-between text-xs font-bold text-[#1E4D3A]">
                  <span>High Appreciation</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C8A96A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
