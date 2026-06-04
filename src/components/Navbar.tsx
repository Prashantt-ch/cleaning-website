"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Sparkles } from "lucide-react";

interface NavbarProps {
  onQuoteClick: () => void;
}

export default function Navbar({ onQuoteClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Before & After", href: "#gallery" },
    { name: "How It Works", href: "#process" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 h-20 flex items-center justify-between px-6 md:px-margin-desktop ${
          scrolled
            ? "bg-white/80 shadow-md backdrop-blur-md border-b border-slate-100"
            : "bg-transparent text-white border-b border-white/10"
        }`}
      >
        <div className="max-w-container-max mx-auto w-full flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-default bg-brand-secondary flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-200">
              <Sparkles className="w-5 h-5 text-brand-accent animate-pulse-slow" />
            </div>
            <span
              className={`font-headline-md font-extrabold uppercase tracking-tight ${
                scrolled ? "text-brand-primary" : "text-white"
              }`}
            >
              SparkClean <span className="text-brand-secondary">Pro</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-semibold text-sm uppercase tracking-wider transition-colors duration-200 hover:text-brand-secondary ${
                  scrolled ? "text-on-surface-variant" : "text-slate-200"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:8005550199"
              className={`flex items-center gap-2 font-bold text-sm uppercase tracking-wider hover:text-brand-secondary transition-colors ${
                scrolled ? "text-brand-primary" : "text-white"
              }`}
            >
              <Phone className="w-4 h-4 text-brand-secondary" />
              (800) 555-0199
            </a>
            <button
              onClick={onQuoteClick}
              className="bg-brand-secondary hover:bg-secondary-container text-white font-bold text-sm uppercase tracking-widest py-3 px-6 rounded-default shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              Get Free Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-default transition-colors ${
              scrolled ? "text-brand-primary" : "text-white"
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-0 w-full bg-white z-40 shadow-xl border-t border-slate-100 flex flex-col p-6 gap-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-brand-primary font-bold text-base uppercase tracking-wider py-2 border-b border-slate-50 hover:text-brand-secondary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-4 mt-2">
              <a
                href="tel:8005550199"
                className="flex items-center justify-center gap-2 text-brand-primary font-extrabold text-base uppercase tracking-wider py-3 border border-slate-200 rounded-default hover:bg-slate-50"
              >
                <Phone className="w-4 h-4 text-brand-secondary" />
                (800) 555-0199
              </a>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onQuoteClick();
                }}
                className="bg-brand-secondary hover:bg-secondary-container text-white font-bold text-base uppercase tracking-widest py-4 rounded-default shadow-md w-full text-center"
              >
                Get Free Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
