import React from 'react';
import { Star, Quote, CheckCircle2, Award, ArrowUpRight } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/projectsData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#F8F5EF] relative border-t border-[#C8A96A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E4D3A]/10 text-[#1E4D3A] text-xs font-bold uppercase tracking-widest mb-3 border border-[#1E4D3A]/20">
            <Award className="w-3.5 h-3.5 text-[#C8A96A]" />
            <span>Trusted By 2,500+ Land Buyers</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#202020] tracking-tight mb-4">
            Real Stories From Satisfied Plot Investors
          </h2>
          <p className="text-sm sm:text-base text-[#202020]/75">
            Hear from doctors, corporate executives, business owners, and NRI investors who built long-term wealth with Shree Dev Developers.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white p-8 rounded-2xl border border-[#C8A96A]/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div>
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-[#C8A96A]/40 mb-4" />

                {/* Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C8A96A] text-[#C8A96A]" />
                  ))}
                </div>

                {/* Quote text */}
                <p className="text-xs sm:text-sm text-[#202020]/80 italic leading-relaxed mb-6 font-medium">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Client Info & Growth Badge */}
              <div className="pt-6 border-t border-black/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.avatarUrl}
                      alt={testimonial.clientName}
                      className="w-11 h-11 rounded-full object-cover border-2 border-[#C8A96A]"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-base text-[#1E4D3A] leading-tight">
                        {testimonial.clientName}
                      </h4>
                      <span className="text-[11px] text-[#7B8B69] block">
                        {testimonial.role} • {testimonial.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] bg-[#F8F5EF] p-2.5 rounded-lg border border-[#C8A96A]/20">
                  <span className="text-[#202020] font-medium">
                    {testimonial.purchasedProject} ({testimonial.plotNumber})
                  </span>
                  <span className="font-bold text-[#1E4D3A] flex items-center gap-0.5">
                    <ArrowUpRight className="w-3 h-3 text-[#C8A96A]" />
                    {testimonial.appreciationAchieved}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
