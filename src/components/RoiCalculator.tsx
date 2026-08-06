import React, { useState } from 'react';
import { TrendingUp, Calculator, DollarSign, ArrowUpRight, ShieldCheck, Sparkles, ChevronRight } from 'lucide-react';

interface RoiCalculatorProps {
  onBookConsultation: () => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onBookConsultation }) => {
  const [activeTab, setActiveTab] = useState<'appreciation' | 'emi'>('appreciation');

  // Appreciation States
  const [initialInvestment, setInitialInvestment] = useState<number>(5000000); // 50 Lakhs
  const [holdingYears, setHoldingYears] = useState<number>(5);
  const [appreciationRate, setAppreciationRate] = useState<number>(15); // 15% p.a.

  // EMI States
  const [plotPrice, setPlotPrice] = useState<number>(4500000); // 45 Lakhs
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20); // 20%
  const [interestRate, setInterestRate] = useState<number>(8.5); // 8.5%
  const [tenureYears, setTenureYears] = useState<number>(15); // 15 Years

  // Appreciation Calculations
  const futureValue = initialInvestment * Math.pow(1 + appreciationRate / 100, holdingYears);
  const netGain = futureValue - initialInvestment;
  const growthMultiplier = (futureValue / initialInvestment).toFixed(2);

  // EMI Calculations
  const downPaymentAmount = (plotPrice * downPaymentPercent) / 100;
  const loanPrincipal = plotPrice - downPaymentAmount;
  const monthlyRate = interestRate / 100 / 12;
  const totalMonths = tenureYears * 12;
  
  const monthlyEmi = Math.round(
    (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
    (Math.pow(1 + monthlyRate, totalMonths) - 1)
  );
  
  const totalPayment = monthlyEmi * totalMonths;
  const totalInterest = totalPayment - loanPrincipal;

  return (
    <section id="roi-calculator" className="py-20 md:py-28 bg-[#143528] text-[#F8F5EF] relative overflow-hidden">
      
      {/* Background Subtle Shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8A96A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#1E4D3A] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8A96A]/15 text-[#E5D2A8] text-xs font-bold uppercase tracking-widest mb-3 border border-[#C8A96A]/30">
            <TrendingUp className="w-3.5 h-3.5 text-[#C8A96A]" />
            <span>Smart Financial Decision Engine</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-tight mb-4">
            Calculate Land Growth & Plot Loan EMI
          </h2>
          <p className="text-sm sm:text-base text-white/70 max-w-2xl mx-auto">
            Land remains India's highest appreciating asset class. Use our financial simulator to forecast wealth creation over time or calculate monthly EMI options.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex justify-center mb-10">
          <div className="bg-[#1E4D3A] p-1.5 rounded-xl border border-[#C8A96A]/30 inline-flex items-center gap-2">
            <button
              onClick={() => setActiveTab('appreciation')}
              className={`px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'appreciation'
                  ? 'bg-[#C8A96A] text-[#143528] shadow-md'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Land Appreciation Forecast</span>
            </button>

            <button
              onClick={() => setActiveTab('emi')}
              className={`px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'emi'
                  ? 'bg-[#C8A96A] text-[#143528] shadow-md'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Plot Loan EMI Estimator</span>
            </button>
          </div>
        </div>

        {/* Calculator Body */}
        {activeTab === 'appreciation' ? (
          <div className="grid lg:grid-cols-12 gap-8 items-center bg-[#1E4D3A] p-6 sm:p-10 rounded-2xl border border-[#C8A96A]/40 shadow-2xl">
            
            {/* Input Controls (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Initial Investment Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#E5D2A8]">
                    Initial Plot Investment
                  </label>
                  <span className="font-serif text-xl font-bold text-white">
                    ₹{(initialInvestment / 100000).toFixed(1)} Lakhs
                  </span>
                </div>
                <input
                  type="range"
                  min={1500000}
                  max={25000000}
                  step={500000}
                  value={initialInvestment}
                  onChange={(e) => setInitialInvestment(Number(e.target.value))}
                  className="w-full accent-[#C8A96A] cursor-pointer bg-[#143528] h-2 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-white/50 mt-1">
                  <span>₹15 Lakhs</span>
                  <span>₹1 Crore</span>
                  <span>₹2.5 Crores</span>
                </div>
              </div>

              {/* Holding Duration Selector */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#E5D2A8] block mb-2">
                  Holding Period (Years)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[3, 5, 7, 10].map((yrs) => (
                    <button
                      key={yrs}
                      onClick={() => setHoldingYears(yrs)}
                      className={`py-2.5 rounded-lg text-xs font-bold transition-all border ${
                        holdingYears === yrs
                          ? 'bg-[#C8A96A] text-[#143528] border-[#C8A96A]'
                          : 'bg-[#143528] text-white border-white/10 hover:border-white/30'
                      }`}
                    >
                      {yrs} Years
                    </button>
                  ))}
                </div>
              </div>

              {/* Annual Appreciation Rate */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#E5D2A8]">
                    Expected Annual Land Appreciation Rate
                  </label>
                  <span className="font-serif text-xl font-bold text-[#C8A96A]">
                    {appreciationRate}% p.a.
                  </span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={25}
                  step={1}
                  value={appreciationRate}
                  onChange={(e) => setAppreciationRate(Number(e.target.value))}
                  className="w-full accent-[#C8A96A] cursor-pointer bg-[#143528] h-2 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-white/50 mt-1">
                  <span>8% (Conservative)</span>
                  <span>15% (Historical High Corridor)</span>
                  <span>25% (Rapid Infrastructure Growth)</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#143528] border border-[#C8A96A]/20 text-xs text-white/80 leading-relaxed">
                <strong className="text-[#E5D2A8] block mb-1">Shree Dev Corridor Insight:</strong>
                Plots along international airport corridors and expressways have historically recorded 14% to 19% compound annual growth (CAGR) over 5-year periods.
              </div>

            </div>

            {/* Results Output (5 cols) */}
            <div className="lg:col-span-5 bg-[#FCFBF8] text-[#202020] p-6 sm:p-8 rounded-xl border-2 border-[#C8A96A] shadow-2xl flex flex-col justify-between">
              
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#7B8B69] mb-1">
                  Forecasted Asset Value ({holdingYears} Years)
                </div>

                <div className="font-serif text-4xl sm:text-5xl font-bold text-[#1E4D3A] mb-2">
                  ₹{(futureValue / 100000).toFixed(2)} Lakhs
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1E4D3A]/10 text-[#1E4D3A] text-xs font-bold mb-6">
                  <ArrowUpRight className="w-4 h-4 text-[#C8A96A]" />
                  <span>{growthMultiplier}x Wealth Creation</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-black/10 text-xs">
                  <div className="flex justify-between text-[#202020]/70">
                    <span>Initial Plot Cost:</span>
                    <strong className="text-[#202020]">₹{(initialInvestment / 100000).toFixed(2)} Lakhs</strong>
                  </div>
                  <div className="flex justify-between text-[#202020]/70">
                    <span>Estimated Net Gain:</span>
                    <strong className="text-[#1E4D3A] font-bold">+₹{(netGain / 100000).toFixed(2)} Lakhs</strong>
                  </div>
                  <div className="flex justify-between text-[#202020]/70">
                    <span>Target Holding Horizon:</span>
                    <strong className="text-[#202020]">{holdingYears} Years</strong>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-black/10">
                <button
                  onClick={onBookConsultation}
                  className="w-full py-3.5 rounded-md bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold uppercase tracking-wider hover:bg-[#143528] transition-colors shadow-md flex items-center justify-center gap-2 border border-[#C8A96A]/40"
                >
                  <span>Request Personalized Land Investment Plan</span>
                  <ChevronRight className="w-4 h-4 text-[#C8A96A]" />
                </button>
              </div>

            </div>

          </div>
        ) : (
          /* EMI Calculator Tab */
          <div className="grid lg:grid-cols-12 gap-8 items-center bg-[#1E4D3A] p-6 sm:p-10 rounded-2xl border border-[#C8A96A]/40 shadow-2xl">
            
            <div className="lg:col-span-7 space-y-6">
              
              {/* Plot Price */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#E5D2A8]">
                    Plot Price
                  </label>
                  <span className="font-serif text-xl font-bold text-white">
                    ₹{(plotPrice / 100000).toFixed(1)} Lakhs
                  </span>
                </div>
                <input
                  type="range"
                  min={2000000}
                  max={20000000}
                  step={500000}
                  value={plotPrice}
                  onChange={(e) => setPlotPrice(Number(e.target.value))}
                  className="w-full accent-[#C8A96A] cursor-pointer bg-[#143528] h-2 rounded-lg"
                />
              </div>

              {/* Down Payment % */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#E5D2A8]">
                    Down Payment ({downPaymentPercent}%)
                  </label>
                  <span className="font-serif text-lg font-bold text-[#C8A96A]">
                    ₹{(downPaymentAmount / 100000).toFixed(2)} Lakhs
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="w-full accent-[#C8A96A] cursor-pointer bg-[#143528] h-2 rounded-lg"
                />
              </div>

              {/* Loan Tenure */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#E5D2A8] block mb-2">
                  Loan Tenure (Years)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[5, 10, 15, 20].map((yrs) => (
                    <button
                      key={yrs}
                      onClick={() => setTenureYears(yrs)}
                      className={`py-2.5 rounded-lg text-xs font-bold transition-all border ${
                        tenureYears === yrs
                          ? 'bg-[#C8A96A] text-[#143528] border-[#C8A96A]'
                          : 'bg-[#143528] text-white border-white/10 hover:border-white/30'
                      }`}
                    >
                      {yrs} Yrs
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#143528] border border-[#C8A96A]/20 text-xs text-white/80">
                <span className="text-[#E5D2A8] font-bold block mb-1">Pre-Approved Bank Partnerships:</span>
                Shree Dev projects are pre-approved by SBI, HDFC Bank, ICICI Bank, and Axis Bank for up to 80% plot loans with minimal documentation.
              </div>

            </div>

            {/* EMI Result Card */}
            <div className="lg:col-span-5 bg-[#FCFBF8] text-[#202020] p-6 sm:p-8 rounded-xl border-2 border-[#C8A96A] shadow-2xl flex flex-col justify-between">
              
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#7B8B69] mb-1">
                  Estimated Monthly EMI
                </div>

                <div className="font-serif text-4xl sm:text-5xl font-bold text-[#1E4D3A] mb-4">
                  ₹{monthlyEmi.toLocaleString()}
                  <span className="text-xs font-sans text-gray-500 font-normal"> / month</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-black/10 text-xs">
                  <div className="flex justify-between text-[#202020]/70">
                    <span>Loan Principal Amount:</span>
                    <strong className="text-[#202020]">₹{(loanPrincipal / 100000).toFixed(2)} Lakhs</strong>
                  </div>
                  <div className="flex justify-between text-[#202020]/70">
                    <span>Down Payment Required:</span>
                    <strong className="text-[#1E4D3A]">₹{(downPaymentAmount / 100000).toFixed(2)} Lakhs</strong>
                  </div>
                  <div className="flex justify-between text-[#202020]/70">
                    <span>Interest Rate Assumption:</span>
                    <strong className="text-[#202020]">{interestRate}% p.a.</strong>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-black/10">
                <button
                  onClick={onBookConsultation}
                  className="w-full py-3.5 rounded-md bg-[#1E4D3A] text-[#F8F5EF] text-xs font-bold uppercase tracking-wider hover:bg-[#143528] transition-colors shadow-md flex items-center justify-center gap-2 border border-[#C8A96A]/40"
                >
                  <span>Apply For Bank Loan Eligibility</span>
                  <ChevronRight className="w-4 h-4 text-[#C8A96A]" />
                </button>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};
