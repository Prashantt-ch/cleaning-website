"use client";

import React, { useState, useEffect } from "react";
import { Calculator, CheckCircle2, Flame, BadgeInfo } from "lucide-react";
import confetti from "canvas-confetti";

interface QuoteEstimatorProps {
  onBookEstimate: (planName: string, size: string) => void;
}

export default function QuoteEstimator({ onBookEstimate }: QuoteEstimatorProps) {
  const [sqFt, setSqFt] = useState(1500);
  const [serviceType, setServiceType] = useState<"res-std" | "res-deep" | "com-std" | "com-deep">("res-deep");
  const [frequency, setFrequency] = useState<"weekly" | "biweekly" | "monthly" | "onetime">("biweekly");
  const [estimate, setEstimate] = useState(249);
  const [originalPrice, setOriginalPrice] = useState(249);
  const [isLocked, setIsLocked] = useState(false);

  // Dynamic Quote Calculation Logic
  useEffect(() => {
    let baseRate = 0.08; // 8 cents per sq ft for residential standard
    
    switch (serviceType) {
      case "res-std":
        baseRate = 0.08;
        break;
      case "res-deep":
        baseRate = 0.12;
        break;
      case "com-std":
        baseRate = 0.15;
        break;
      case "com-deep":
        baseRate = 0.22;
        break;
    }

    let rawTotal = sqFt * baseRate;

    // Minimum check
    const minPrices = {
      "res-std": 120,
      "res-deep": 180,
      "com-std": 250,
      "com-deep": 390,
    };
    if (rawTotal < minPrices[serviceType]) {
      rawTotal = minPrices[serviceType];
    }

    setOriginalPrice(Math.round(rawTotal));

    // Apply frequency discounts
    let discount = 1.0;
    if (frequency === "weekly") discount = 0.80; // 20% off
    else if (frequency === "biweekly") discount = 0.90; // 10% off
    else if (frequency === "monthly") discount = 0.95; // 5% off

    setEstimate(Math.round(rawTotal * discount));
  }, [sqFt, serviceType, frequency]);

  const handleLockEstimate = () => {
    setIsLocked(true);
    
    confetti({
      particleCount: 80,
      spread: 60,
      colors: ["#06B6D4", "#3B82F6"],
    });

    const tierNames = {
      "res-std": "Residential Standard Clean",
      "res-deep": "Residential Deep Clean",
      "com-std": "Corporate Basic Clean",
      "com-deep": "Corporate Deep Clean",
    };

    if (onBookEstimate) {
      onBookEstimate(tierNames[serviceType], `${sqFt.toLocaleString()} sq ft`);
    }

    setTimeout(() => {
      setIsLocked(false);
    }, 3000);
  };

  return (
    <section id="estimator" className="py-24 px-6 md:px-margin-desktop bg-[#F8FAFC] border-b border-outline-variant">
      <div className="max-w-4xl mx-auto bg-white border border-outline-variant rounded-lg overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12">
        
        {/* Left Side: Form Controls */}
        <div className="md:col-span-7 p-6 md:p-8 flex flex-col gap-6 text-brand-primary">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary rounded-default flex items-center justify-center text-white">
              <Calculator className="w-5 h-5 text-brand-accent" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg uppercase tracking-tight">
                AI Quote Estimator
              </h3>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block">
                Instant calculations & budget staging
              </span>
            </div>
          </div>

          {/* Service Selector */}
          <div>
            <label className="block text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider mb-2">
              Select Cleaning Tier
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setServiceType("res-std")}
                className={`py-3 px-4 rounded-default border text-xs font-bold uppercase tracking-wider text-center transition-all cursor-pointer select-none ${
                  serviceType === "res-std"
                    ? "border-brand-secondary bg-brand-secondary/5 text-brand-secondary font-extrabold"
                    : "border-outline-variant hover:border-slate-300 text-brand-primary"
                }`}
              >
                Res. Standard
              </button>
              <button
                type="button"
                onClick={() => setServiceType("res-deep")}
                className={`py-3 px-4 rounded-default border text-xs font-bold uppercase tracking-wider text-center transition-all cursor-pointer select-none ${
                  serviceType === "res-deep"
                    ? "border-brand-secondary bg-brand-secondary/5 text-brand-secondary font-extrabold"
                    : "border-outline-variant hover:border-slate-300 text-brand-primary"
                }`}
              >
                Res. Deep Clean
              </button>
              <button
                type="button"
                onClick={() => setServiceType("com-std")}
                className={`py-3 px-4 rounded-default border text-xs font-bold uppercase tracking-wider text-center transition-all cursor-pointer select-none ${
                  serviceType === "com-std"
                    ? "border-brand-secondary bg-brand-secondary/5 text-brand-secondary font-extrabold"
                    : "border-outline-variant hover:border-slate-300 text-brand-primary"
                }`}
              >
                Corp. Basic
              </button>
              <button
                type="button"
                onClick={() => setServiceType("com-deep")}
                className={`py-3 px-4 rounded-default border text-xs font-bold uppercase tracking-wider text-center transition-all cursor-pointer select-none ${
                  serviceType === "com-deep"
                    ? "border-brand-secondary bg-brand-secondary/5 text-brand-secondary font-extrabold"
                    : "border-outline-variant hover:border-slate-300 text-brand-primary"
                }`}
              >
                Corp. Deep Clean
              </button>
            </div>
          </div>

          {/* Sq Ft Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider">
                Specify Area Size
              </label>
              <span className="text-sm font-extrabold text-brand-secondary bg-brand-secondary/15 px-3 py-1 rounded-full">
                {sqFt.toLocaleString()} sq ft
              </span>
            </div>
            <input
              type="range"
              min="500"
              max="10000"
              step="100"
              value={sqFt}
              onChange={(e) => setSqFt(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-2 uppercase">
              <span>500 sq ft</span>
              <span>5,000 sq ft</span>
              <span>10,000 sq ft</span>
            </div>
          </div>

          {/* Frequency Toggle */}
          <div>
            <label className="block text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider mb-2">
              Frequency Discount Schedule
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: "weekly", label: "Weekly", desc: "20% Off" },
                { id: "biweekly", label: "Bi-Weekly", desc: "10% Off" },
                { id: "monthly", label: "Monthly", desc: "5% Off" },
                { id: "onetime", label: "One-Time", desc: "Reg." },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFrequency(f.id as any)}
                  className={`py-2 px-1 rounded-default border text-center flex flex-col items-center justify-center cursor-pointer select-none transition-all ${
                    frequency === f.id
                      ? "border-brand-secondary bg-brand-secondary/5 text-brand-secondary font-extrabold"
                      : "border-outline-variant hover:border-slate-300 text-brand-primary"
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase">{f.label}</span>
                  <span className={`text-[8px] font-bold mt-0.5 ${frequency === f.id ? "text-brand-accent" : "text-slate-400"}`}>
                    {f.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Output & Locking */}
        <div className="md:col-span-5 bg-brand-primary p-6 md:p-8 flex flex-col justify-between items-center text-center text-white border-t md:border-t-0 md:border-l border-outline-variant/10 relative overflow-hidden">
          
          {/* Subtle background glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-brand-secondary/15 filter blur-3xl"></div>

          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-accent block mb-6">
              Instant Estimate Total
            </span>
            
            {/* Price presentation */}
            <div className="flex flex-col items-center justify-center mb-6">
              {frequency !== "onetime" && (
                <span className="text-slate-400 text-sm font-extrabold line-through uppercase tracking-wider mb-1">
                  ${originalPrice} {frequency === "weekly" || frequency === "biweekly" || frequency === "monthly" ? "/ clean" : ""}
                </span>
              )}
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black tracking-tight text-white animate-pulse-slow">
                  ${estimate}
                </span>
                <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                  / clean
                </span>
              </div>
            </div>

            {/* Micro-incentive */}
            <div className="inline-flex items-center gap-1.5 bg-brand-secondary/15 text-brand-secondary border border-brand-secondary/35 rounded-full px-4 py-1 text-[10px] font-extrabold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 fill-brand-accent text-brand-accent animate-bounce" />
              Locked Rate Proposal
            </div>
          </div>

          <div className="w-full mt-8">
            {isLocked ? (
              <div className="bg-green-700/80 border border-green-600 rounded-default text-white p-4 flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-green-300 shrink-0" />
                Quote Specifications Staged
              </div>
            ) : (
              <button
                onClick={handleLockEstimate}
                className="w-full bg-brand-secondary hover:bg-secondary-container text-white font-extrabold text-xs uppercase tracking-widest py-4 rounded-default shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                Secure This Rate
              </button>
            )}
            <div className="flex items-center gap-1.5 justify-center mt-4 text-[8px] text-slate-400 font-bold uppercase tracking-widest">
              <BadgeInfo className="w-3 h-3 text-slate-500 shrink-0" />
              <span>Est. excludes tax. Subjects to final visual check.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
