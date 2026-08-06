import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck, FileCheck, Lock, Headphones, Landmark, Sparkles } from 'lucide-react';

interface FaqItem {
  id: string;
  category: 'legal' | 'financial' | 'process' | 'support';
  question: string;
  answer: string;
  badge?: string;
}

export const FaqSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>('doc-1');

  const faqs: FaqItem[] = [
    {
      id: 'doc-1',
      category: 'legal',
      question: 'What legal documentation and approvals are verified before plot registration?',
      answer:
        'Every Shree Dev project undergoes a rigorous 3-tier legal audit. We guarantee 100% DTCP approval, state RERA registration, verified Encumbrance Certificate (EC for 30+ years), parent document traceability, and unencumbered title deeds. You receive full legal clearance copies prior to paying any token amount.',
      badge: 'Documentation Process',
    },
    {
      id: 'doc-2',
      category: 'legal',
      question: 'How is Patta transfer and land revenue name change handled after purchase?',
      answer:
        'Our in-house Legal & Revenue Desk handles the entire post-registration Patta transfer process on your behalf at no extra service fee. We submit the registered deed to the zonal Tahsildar office and ensure your official Patta / Chitta document is issued in your name within 21 to 30 working days.',
      badge: 'Documentation Process',
    },
    {
      id: 'pay-1',
      category: 'financial',
      question: 'How secure is my token booking payment and what are the payment terms?',
      answer:
        'Your initial booking token (₹50,000) is deposited directly into an official corporate escrow bank account and is 100% refundable within 14 days if legal title verification does not meet your complete satisfaction. The remaining balance can be structured through bank loans or flexible 15-to-30 day payment schedules.',
      badge: 'Payment Security',
    },
    {
      id: 'pay-2',
      category: 'financial',
      question: 'Which nationalized banks provide plot loans for Shree Dev layouts?',
      answer:
        'Because all our layouts carry pre-approved DTCP & RERA clearances, top financial institutions—including State Bank of India (SBI), HDFC Bank, ICICI Bank, Axis Bank, and LIC Housing Finance—offer up to 80% plot purchase loans with minimal processing time.',
      badge: 'Payment Security',
    },
    {
      id: 'sup-1',
      category: 'support',
      question: 'What post-purchase maintenance and community security support do you provide?',
      answer:
        'We provide 3 years of complimentary estate maintenance following layout launch. This includes 24/7 security guard deployment at the grand arch entrance, active CCTV perimeter surveillance, regular Avenue plantation upkeep, blacktop road cleaning, and underground utility maintenance.',
      badge: 'Post-Purchase Support',
    },
    {
      id: 'sup-2',
      category: 'support',
      question: 'Can Shree Dev assist with villa construction or resale when I decide to liquidate?',
      answer:
        'Yes. We offer turnkey residential villa construction services with customizable architectural blueprints. Should you choose to sell for profit after land appreciation, our Investor Resale Desk assists in listing and finding qualified buyers to maximize your capital return.',
      badge: 'Post-Purchase Support',
    },
    {
      id: 'proc-1',
      category: 'process',
      question: 'What is the step-by-step process for a non-resident (NRI) or outstation plot buyer?',
      answer:
        'We specialize in seamless NRI plot acquisitions. Our team conducts virtual 3D site walkthroughs, provides live video tours with a dedicated land advisor, handles legal verification digitally via secure portal, and facilitates Power of Attorney (POA) registration if you cannot travel in person.',
      badge: 'Buying Process',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Questions', icon: <HelpCircle className="w-3.5 h-3.5 text-[#C8A96A]" /> },
    { id: 'legal', label: 'Documentation & Titles', icon: <FileCheck className="w-3.5 h-3.5 text-[#C8A96A]" /> },
    { id: 'financial', label: 'Payment & Loans', icon: <Lock className="w-3.5 h-3.5 text-[#C8A96A]" /> },
    { id: 'support', label: 'Post-Purchase Support', icon: <Headphones className="w-3.5 h-3.5 text-[#C8A96A]" /> },
  ];

  const filteredFaqs = activeCategory === 'all' ? faqs : faqs.filter((f) => f.category === activeCategory);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#FCFBF8] relative border-t border-[#C8A96A]/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1E4D3A]/10 text-[#1E4D3A] text-xs font-bold uppercase tracking-widest mb-3 border border-[#1E4D3A]/20">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96A]" />
            <span>Investor Guidance & FAQs</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#202020] tracking-tight mb-3">
            Investment Clarity & Legal Transparency
          </h2>
          <p className="text-sm text-[#202020]/75">
            Clear, uncompromising answers to essential questions regarding documentation, escrow payment security, bank loans, and post-purchase estate care.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#1E4D3A] text-[#F8F5EF] shadow-md border border-[#C8A96A]/50'
                    : 'bg-white text-[#202020]/80 hover:bg-[#1E4D3A]/5 border border-black/10'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Accordion List with Minimal Spacing */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 bg-white overflow-hidden ${
                  isOpen
                    ? 'border-[#C8A96A] shadow-md ring-1 ring-[#C8A96A]/30'
                    : 'border-black/10 hover:border-[#C8A96A]/50 shadow-2xs'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-start gap-3.5">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                      isOpen ? 'bg-[#1E4D3A] text-[#E5D2A8]' : 'bg-[#F8F5EF] text-[#1E4D3A]'
                    }`}>
                      ?
                    </div>
                    <div>
                      {faq.badge && (
                        <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#C8A96A] mb-1">
                          {faq.badge}
                        </span>
                      )}
                      <h3 className="font-serif text-base sm:text-lg font-bold text-[#202020] leading-snug">
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  <div className={`p-2 rounded-full transition-transform duration-300 shrink-0 ${
                    isOpen ? 'rotate-180 bg-[#1E4D3A] text-[#C8A96A]' : 'bg-[#F8F5EF] text-gray-500'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-[#202020]/80 leading-relaxed border-t border-gray-100 bg-[#FCFBF8]">
                    <p className="pl-10 border-l-2 border-[#C8A96A]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Reassurance Footer Banner */}
        <div className="mt-10 p-6 rounded-2xl bg-[#143528] text-[#F8F5EF] border border-[#C8A96A]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1E4D3A] text-[#C8A96A] flex items-center justify-center border border-[#C8A96A]/40 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-[#E5D2A8]">Have a Specific Legal or Payment Question?</h4>
              <p className="text-xs text-[#F8F5EF]/70">Our Senior Land Legal Advisors are available for direct, zero-obligation consultations.</p>
            </div>
          </div>

          <a
            href="tel:+919876543210"
            className="px-5 py-2.5 rounded-full bg-[#C8A96A] text-[#143528] text-xs font-bold uppercase tracking-wider hover:bg-[#E5D2A8] transition-colors shrink-0 shadow-sm"
          >
            Speak With Legal Desk
          </a>
        </div>

      </div>
    </section>
  );
};
