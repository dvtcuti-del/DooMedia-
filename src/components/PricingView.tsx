import React, { useState } from 'react';
import { Check, Award, ShieldCheck, Zap } from 'lucide-react';
import { PRICING_PLANS } from '../data/mockDatabase';
import { useApp } from '../context/AppContext';

export const PricingView: React.FC = () => {
  const { setIsAuthOpen, showToast } = useApp();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
          <Award className="w-4 h-4" />
          <span>Enterprise & Rightsholder Licensing Plans</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Transparent Protection Plans
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Scale your copyright protection with SHA-256 cryptographic timestamps, digital certificates, and automated DMCA enforcement.
        </p>

        {/* Billing Switch */}
        <div className="pt-4 flex items-center justify-center space-x-3 text-xs font-semibold">
          <span className={billingCycle === 'monthly' ? 'text-amber-300' : 'text-slate-400'}>Monthly Billing</span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className="w-12 h-6 bg-slate-800 border border-slate-700 rounded-full p-1 relative transition-colors"
          >
            <div
              className={`w-4 h-4 rounded-full bg-amber-400 transition-transform ${
                billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={billingCycle === 'yearly' ? 'text-amber-300' : 'text-slate-400'}>
            Yearly Billing <span className="bg-amber-500/20 text-amber-400 text-[10px] px-2 py-0.5 rounded font-mono font-bold">20% OFF</span>
          </span>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {PRICING_PLANS.map((plan) => {
          const price = billingCycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;
          return (
            <div
              key={plan.id}
              className={`relative bg-slate-900 border rounded-2xl p-8 flex flex-col justify-between transition-all ${
                plan.popular
                  ? 'border-amber-400 shadow-2xl shadow-amber-500/10 ring-2 ring-amber-400/20 scale-105 z-10'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md font-mono">
                  MOST POPULAR
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-white">{plan.name}</h3>
                  <div className="flex items-baseline space-x-1 mt-3">
                    <span className="font-serif font-extrabold text-4xl text-amber-400">${price}</span>
                    <span className="text-xs text-slate-400">/{billingCycle === 'yearly' ? 'year' : 'month'}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">
                    {plan.storageGB} GB Cloud Storage • {plan.certificatesPerMonth} Certificates / mo
                  </p>
                </div>

                <ul className="space-y-3 pt-4 border-t border-slate-800 text-xs text-slate-300">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5">
                      <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  showToast(`Selected ${plan.name} plan`);
                  setIsAuthOpen(true);
                }}
                className={`w-full mt-8 py-3.5 rounded-xl font-bold text-xs transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-slate-950 shadow-lg shadow-amber-500/20'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
                }`}
              >
                Choose {plan.name}
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
};
