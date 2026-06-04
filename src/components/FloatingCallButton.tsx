"use client";

import React from "react";
import { Phone } from "lucide-react";

export default function FloatingCallButton() {
  return (
    <a
      href="tel:8005550199"
      className="fixed bottom-6 left-6 md:hidden w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 active:scale-95 z-45 border-2 border-white"
      aria-label="Call SparkClean Hotline"
    >
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25"></span>
      <Phone className="w-6 h-6 animate-bounce" />
    </a>
  );
}
