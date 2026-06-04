"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator } from "lucide-react";

interface StickyQuoteButtonProps {
  onClick: () => void;
}

export default function StickyQuoteButton({ onClick }: StickyQuoteButtonProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button if scrolled past 500px
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ type: "spring", stiffness: 120, damping: 15 }}
          className="fixed bottom-6 left-6 hidden md:flex z-45"
        >
          <button
            onClick={onClick}
            className="bg-brand-secondary hover:bg-secondary-container text-white font-bold text-xs uppercase tracking-widest py-4 px-6 rounded-default shadow-2xl hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer border-2 border-white"
          >
            <Calculator className="w-4 h-4 text-brand-accent animate-bounce" />
            Get Free Quote
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
