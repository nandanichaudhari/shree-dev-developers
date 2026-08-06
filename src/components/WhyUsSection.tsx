import React from 'react';
import { MapPin, ShieldCheck, FileCheck, Users } from 'lucide-react';

export const WhyUsSection: React.FC = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Prime Locations',
      description: 'Handpicked plots in rapidly developing high-growth infrastructure corridors.',
    },
    {
      icon: ShieldCheck,
      title: 'Safe Investment',
      description: '100% legal title clearance with 30-year advocates audit reports.',
    },
    {
      icon: FileCheck,
      title: 'Transparent Process',
      description: 'Clear documentation, DTCP/RERA approvals, and zero hidden costs.',
    },
    {
      icon: Users,
      title: 'Trusted Guidance',
      description: '15+ years of dedicated land development expertise and buyer support.',
    },
  ];

  return (
    <section id="why-us" className="py-20 md:py-24 bg-[#FCFBF8] relative border-t border-[#C8A96A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            The Shree Dev Advantage
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#202020] tracking-tight">
            Why Choose Shree Dev Developers
          </h2>
          <div className="w-12 h-0.5 bg-[#C8A96A] mx-auto mt-4" />
        </div>

        {/* 4 Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="bg-white p-7 rounded-2xl border border-[#C8A96A]/20 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Gold Accent Top Line */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C8A96A] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="w-12 h-12 rounded-xl bg-[#F8F5EF] border border-[#C8A96A]/30 flex items-center justify-center text-[#1E4D3A] mb-5 group-hover:bg-[#1E4D3A] group-hover:text-[#C8A96A] transition-colors duration-300">
                  <Icon className="w-6 h-6 stroke-[1.75]" />
                </div>

                <h3 className="font-serif text-xl font-bold text-[#202020] mb-2 group-hover:text-[#1E4D3A] transition-colors">
                  {feature.title}
                </h3>

                <p className="text-xs text-[#202020]/75 leading-relaxed font-normal">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
