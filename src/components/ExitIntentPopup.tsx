"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Mail, CheckCircle } from "lucide-react";
import confetti from "canvas-confetti";

export default function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Check dynamically in the handler to see if they've already seen it
      const hasSeenPopup = sessionStorage.getItem("sparkclean_exit_intent_seen");
      if (hasSeenPopup) return;

      // Exit intent is typical when mouse moves above the top edge of viewport (y < 20)
      if (e.clientY < 20) {
        setIsVisible(true);
        sessionStorage.setItem("sparkclean_exit_intent_seen", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  const handleClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);

    setTimeout(() => {
      // Save lead to local storage
      const currentLeads = JSON.parse(localStorage.getItem("sparkclean_exit_leads") || "[]");
      localStorage.setItem("sparkclean_exit_leads", JSON.stringify([...currentLeads, { email, id: Date.now() }]));

      setIsSuccess(true);
      
      confetti({
        particleCount: 100,
        spread: 70,
        colors: ["#3B82F6", "#06B6D4"],
      });

      // Automatically hide after 3 seconds
      setTimeout(() => {
        setIsVisible(false);
      }, 3000);
    }, 1200);
  };

  const handleDismiss = () => {
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-55 bg-brand-primary/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-md bg-white border border-outline-variant rounded-lg p-8 relative shadow-2xl text-brand-primary text-center"
          >
            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 text-slate-400 hover:text-brand-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {isSuccess ? (
              <div className="flex flex-col items-center justify-center py-8 gap-4">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center text-green-500 border border-green-200">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight text-brand-primary">
                  10% Voucher Secured!
                </h3>
                <p className="text-xs text-on-surface-variant font-semibold">
                  We have sent your discount code to <span className="text-brand-secondary">{email}</span>. Use it during your booking consultation!
                </p>
              </div>
            ) : (
              <>
                {/* Banner Sparkle */}
                <div className="mx-auto w-12 h-12 bg-brand-secondary/15 rounded-full flex items-center justify-center text-brand-secondary mb-4">
                  <Sparkles className="w-6 h-6 animate-pulse-slow" />
                </div>

                <h3 className="text-2xl font-black uppercase tracking-tight text-brand-primary mb-2">
                  Wait! Don't Leave Clean Cash On The Table
                </h3>
                <p className="text-sm text-on-surface-variant font-medium mb-6 leading-relaxed">
                  Get <span className="text-brand-secondary font-extrabold text-base">10% Off</span> your first premium cleaning service. Lock in your discount voucher now.
                </p>

                <form onSubmit={handleClaim} className="flex flex-col gap-4">
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-soft-gray border border-outline-variant rounded-default pl-9 pr-3 py-3.5 text-xs font-semibold focus:ring-2 focus:ring-brand-secondary focus:border-transparent outline-none text-brand-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitted}
                    className="bg-brand-secondary hover:bg-secondary-container text-white font-extrabold text-xs uppercase tracking-widest py-4 rounded-default shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {submitted ? "Securing Voucher..." : "Claim 10% Off Voucher"}
                  </button>
                </form>

                <button
                  onClick={handleDismiss}
                  className="text-[10px] font-bold text-slate-400 hover:text-brand-primary uppercase tracking-widest mt-4 cursor-pointer outline-none"
                >
                  No thanks, I prefer paying full price
                </button>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
