"use client";

import React, { useState } from "react";
import { Check, Info, Sparkles } from "lucide-react";

interface PricingTier {
  name: string;
  price: string;
  billing: string;
  description: string;
  features: string[];
  ctaText: string;
  isPopular: boolean;
}

const residentialPlans: PricingTier[] = [
  {
    name: "Essential Clean",
    price: "$149",
    billing: "per service",
    description: "Ideal for regular upkeep and busy households that need consistent maintenance.",
    features: [
      "Dusting & surface wiping",
      "Vacuuming & floor mopping",
      "Bathroom sanitation",
      "Kitchen surface clean",
      "Trash disposal",
      "Vetted cleaning technician",
    ],
    ctaText: "Choose Essential",
    isPopular: false,
  },
  {
    name: "Elite Standard",
    price: "$249",
    billing: "per service",
    description: "Our signature detailed package. Perfect for deep sanitization and busy estates.",
    features: [
      "All Essential Clean features",
      "Baseboard detail wiping",
      "Window interior cleaning",
      "Cabinet exterior detail",
      "Oven & microwave interior clean",
      "Air filter dusting & replacement",
      "Premium eco-friendly supplies",
    ],
    ctaText: "Request Elite Plan",
    isPopular: true,
  },
  {
    name: "Grand Estate Premium",
    price: "$399",
    billing: "per service",
    description: "Complete ultimate sanitization and luxury estate staging for absolute pristine care.",
    features: [
      "All Elite Standard features",
      "Wall detailing & scuff removal",
      "Carpet steam sanitation",
      "Furniture conditioning",
      "Refrigerator deep sanitization",
      "Patio sweep & exterior glass",
      "Dedicated account manager",
      "Flexible schedule override",
    ],
    ctaText: "Request Premium Plan",
    isPopular: false,
  },
];

const commercialPlans: PricingTier[] = [
  {
    name: "Workspace Basic",
    price: "$299",
    billing: "per clean",
    description: "Standard daily/weekly maintenance for small corporate offices and shops.",
    features: [
      "Desk & surface dusting",
      "High-traffic floor care",
      "Restroom disinfection",
      "Kitchenette surface clean",
      "Waste & recycling disposal",
      "Security compliance protocol",
    ],
    ctaText: "Choose Basic",
    isPopular: false,
  },
  {
    name: "Corporate Standard",
    price: "$499",
    billing: "per clean",
    description: "Complete facility care and deep sanitation for standard mid-sized corporate offices.",
    features: [
      "All Workspace Basic features",
      "Window interior washing",
      "Carpet spot deep extraction",
      "Breakroom appliance deep clean",
      "Keyboard & device sanitization",
      "SLA compliance checklist",
      "Dedicated evening cleaning crew",
    ],
    ctaText: "Request Standard",
    isPopular: true,
  },
  {
    name: "Industrial Complete",
    price: "$799",
    billing: "per clean",
    description: "Rigorous high-grade facility sanitation for large office buildings and medical zones.",
    features: [
      "All Corporate Standard features",
      "EPA-approved deep disinfection",
      "Hard floor strip & buff care",
      "HVAC vents & filter deep clean",
      "Post-construction scale details",
      "24/7 emergency clean support",
      "Monthly SLA audit reports",
    ],
    ctaText: "Request Custom SLA",
    isPopular: false,
  },
];

interface PricingProps {
  onPlanSelect: (planName: string) => void;
}

export default function Pricing({ onPlanSelect }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<"residential" | "commercial">("residential");

  const plans = billingCycle === "residential" ? residentialPlans : commercialPlans;

  return (
    <section id="pricing" className="py-24 px-6 md:px-margin-desktop bg-white border-b border-outline-variant">
      <div className="max-w-container-max mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-secondary">
            Transparent Investment
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-brand-primary">
            SLA Service Tiers & Pricing
          </h2>
          <p className="text-base text-on-surface-variant font-medium max-w-xl">
            Choose the plan that fits your facility guidelines. No hidden fees, fully insured personnel, and guaranteed results.
          </p>

          {/* Toggle Button */}
          <div className="flex items-center bg-soft-gray p-1.5 rounded-full border border-outline-variant mt-6">
            <button
              onClick={() => setBillingCycle("residential")}
              className={`px-6 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-350 cursor-pointer ${
                billingCycle === "residential"
                  ? "bg-brand-primary text-white shadow-md"
                  : "text-on-surface-variant hover:text-brand-primary"
              }`}
            >
              Residential Care
            </button>
            <button
              onClick={() => setBillingCycle("commercial")}
              className={`px-6 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-350 cursor-pointer ${
                billingCycle === "commercial"
                  ? "bg-brand-primary text-white shadow-md"
                  : "text-on-surface-variant hover:text-brand-primary"
              }`}
            >
              Commercial Facilities
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white border rounded-lg p-8 flex flex-col justify-between transition-all duration-300 relative ${
                plan.isPopular
                  ? "border-brand-secondary shadow-2xl scale-102 z-10 md:-translate-y-2 ring-4 ring-brand-secondary/10"
                  : "border-outline-variant hover:border-slate-400 hover:shadow-lg"
              }`}
            >
              {/* Popular Tag */}
              {plan.isPopular && (
                <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-brand-secondary text-white text-[10px] font-black uppercase tracking-widest py-1.5 px-4 rounded-full flex items-center gap-1 shadow-md">
                  <Sparkles className="w-3.5 h-3.5 fill-brand-accent text-brand-accent animate-pulse-slow" />
                  Most Popular
                </span>
              )}

              {/* Card Header */}
              <div>
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-brand-primary mb-2">
                  {plan.name}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed font-medium mb-6 min-h-[48px]">
                  {plan.description}
                </p>

                {/* Price Display */}
                <div className="flex items-baseline gap-1 border-b border-slate-100 pb-6 mb-6">
                  <span className="text-4xl md:text-5xl font-black text-brand-primary tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">
                    / {plan.billing}
                  </span>
                </div>

                {/* Features List */}
                <ul className="flex flex-col gap-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs font-semibold text-on-surface">
                      <div className="w-4 h-4 rounded-full bg-brand-secondary/15 text-brand-secondary flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-brand-secondary" />
                      </div>
                      <span className="leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onPlanSelect(`${billingCycle.toUpperCase()} - ${plan.name}`)}
                className={`mt-8 py-3.5 px-6 rounded-default font-bold text-xs uppercase tracking-widest text-center transition-all duration-200 cursor-pointer ${
                  plan.isPopular
                    ? "bg-brand-secondary hover:bg-secondary-container text-white shadow-md hover:shadow-lg hover:-translate-y-0.5"
                    : "bg-brand-primary hover:bg-brand-primary/90 text-white hover:shadow-md"
                }`}
              >
                {plan.ctaText}
              </button>
            </div>
          ))}
        </div>

        {/* Small Notice */}
        <div className="flex items-center gap-2 justify-center mt-12 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
          <Info className="w-4 h-4 text-brand-secondary shrink-0" />
          <span>All packages are customizable. Contact us for custom recurring SLAs or corporate audit reviews.</span>
        </div>

      </div>
    </section>
  );
}
