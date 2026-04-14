import React, { useState, useEffect } from 'react';
import { Calculator, DollarSign, Percent, Calendar } from 'lucide-react';

interface MortgageCalculatorProps {
  propertyPrice: number;
}

const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({ propertyPrice }) => {
  const [downPayment, setDownPayment] = useState(propertyPrice * 0.2);
  const [interestRate, setInterestRate] = useState(4.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    const principal = propertyPrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    if (monthlyRate === 0) {
      setMonthlyPayment(principal / numberOfPayments);
    } else {
      const x = Math.pow(1 + monthlyRate, numberOfPayments);
      const monthly = (principal * x * monthlyRate) / (x - 1);
      setMonthlyPayment(monthly);
    }
  }, [propertyPrice, downPayment, interestRate, loanTerm]);

  return (
    <div className="bg-white dark:bg-charcoal/50 border border-charcoal/5 dark:border-warm-white/5 p-8 shadow-sm">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center">
          <Calculator className="text-gold" size={20} />
        </div>
        <h3 className="text-xl font-serif">Mortgage Calculator</h3>
      </div>

      <div className="space-y-6">
        {/* Down Payment */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-charcoal/60 dark:text-warm-white/60">Down Payment</label>
            <span className="text-sm font-bold text-gold">${downPayment.toLocaleString()}</span>
          </div>
          <div className="relative">
            <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30" size={16} />
            <input
              type="range"
              min="0"
              max={propertyPrice}
              step="10000"
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full accent-gold h-1.5 bg-charcoal/10 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        {/* Interest Rate */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-charcoal/60 dark:text-warm-white/60">Interest Rate (%)</label>
            <span className="text-sm font-bold text-gold">{interestRate}%</span>
          </div>
          <div className="relative">
            <Percent className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30" size={16} />
            <input
              type="range"
              min="0.1"
              max="15"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-gold h-1.5 bg-charcoal/10 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        {/* Loan Term */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-charcoal/60 dark:text-warm-white/60">Loan Term (Years)</label>
            <span className="text-sm font-bold text-gold">{loanTerm} Years</span>
          </div>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30" size={16} />
            <input
              type="range"
              min="5"
              max="40"
              step="5"
              value={loanTerm}
              onChange={(e) => setLoanTerm(Number(e.target.value))}
              className="w-full accent-gold h-1.5 bg-charcoal/10 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        {/* Result */}
        <div className="pt-8 mt-8 border-t border-charcoal/5 dark:border-warm-white/5">
          <p className="text-sm text-charcoal/60 dark:text-warm-white/60 mb-2">Estimated Monthly Payment</p>
          <h4 className="text-4xl font-serif text-charcoal dark:text-warm-white">
            ${Math.round(monthlyPayment).toLocaleString()}
            <span className="text-base font-sans text-charcoal/40 dark:text-warm-white/40 ml-2">/ month</span>
          </h4>
        </div>

        <button className="w-full bg-charcoal dark:bg-black text-white py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-gold transition-colors duration-300 mt-4">
          Get Pre-Approved
        </button>
      </div>
    </div>
  );
};

export default MortgageCalculator;
