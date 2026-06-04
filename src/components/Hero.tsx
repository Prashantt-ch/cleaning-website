"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, Phone, CheckCircle, Calendar, Sparkles, Building, ChevronRight, User, Mail } from "lucide-react";
import confetti from "canvas-confetti";

interface HeroProps {
  onQuoteSubmitSuccess: () => void;
}

export default function Hero({ onQuoteSubmitSuccess }: HeroProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    propertyType: "Premium Residential",
    propertySize: "1,000 - 2,000 sq ft",
    serviceType: "Deep Cleaning",
    frequency: "Bi-Weekly",
    preferredDate: "",
  });
  
  const [submitting, setSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      // Save lead data to LocalStorage
      const currentLeads = JSON.parse(localStorage.getItem("sparkclean_leads") || "[]");
      const newLead = { ...formData, id: Date.now(), dateCreated: new Date().toISOString() };
      localStorage.setItem("sparkclean_leads", JSON.stringify([...currentLeads, newLead]));

      setSubmitting(false);
      setIsSuccess(true);
      
      // Fire premium confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#3B82F6", "#06B6D4", "#0F172A"],
      });

      // Notify parent component if needed
      if (onQuoteSubmitSuccess) {
        onQuoteSubmitSuccess();
      }

      // Reset success state after 4 seconds
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          propertyType: "Premium Residential",
          propertySize: "1,000 - 2,000 sq ft",
          serviceType: "Deep Cleaning",
          frequency: "Bi-Weekly",
          preferredDate: "",
        });
      }, 4000);
    }, 1500);
  };

  return (
    <section className="relative min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden px-6 md:px-margin-desktop bg-brand-primary">
      {/* Background Image Overlay with deep primary tint */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Premium cleaning"
          className="w-full h-full object-cover opacity-25 mix-blend-multiply"
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary via-brand-primary/95 to-brand-secondary/35"></div>
      </div>

      <div className="relative z-10 w-full max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Copy and trust badges */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left text-white gap-6">
          
          {/* Customer Rating display */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20"
          >
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400" />
              ))}
            </div>
            <span className="text-xs font-semibold tracking-wider uppercase text-slate-100">
              5.0 Star Rated (150+ Google Reviews)
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.05]"
          >
            A Professional Clean <br />
            <span className="text-brand-secondary">That Sparkles</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg lg:text-xl text-slate-300 max-w-xl leading-relaxed"
          >
            SaaS-inspired precision cleaning operations for luxury residences and corporate offices. Fully insured, background-checked staff, and 100% satisfaction guarantee.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#services"
              className="bg-brand-secondary hover:bg-secondary-container text-white font-bold text-sm uppercase tracking-widest py-4 px-10 rounded-default text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              Explore Capabilities
            </a>
            <a
              href="tel:8005550199"
              className="bg-transparent hover:bg-white/10 text-white border-2 border-white font-bold text-sm uppercase tracking-widest py-4 px-10 rounded-default text-center flex items-center justify-center gap-2 transition-all"
            >
              <Phone className="w-4 h-4 text-brand-secondary" />
              Call Now
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 border-t border-white/10 pt-6 w-full text-center lg:text-left"
          >
            <span className="text-xs uppercase tracking-widest font-semibold text-slate-400 block mb-4">
              Trusted by Leading Facilities
            </span>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 opacity-50 grayscale hover:opacity-85 transition-opacity">
              <span className="font-extrabold uppercase tracking-widest text-sm">Apex Corp</span>
              <span className="font-extrabold uppercase tracking-widest text-sm">Nexus Global</span>
              <span className="font-extrabold uppercase tracking-widest text-sm">Stark Ind.</span>
              <span className="font-extrabold uppercase tracking-widest text-sm">OmniCorp</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Lead Capture Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-5 w-full max-w-md mx-auto"
        >
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-2xl border-t-8 border-brand-secondary relative overflow-hidden text-brand-primary">
            
            {/* Sparkle background details */}
            <div className="absolute top-0 right-0 p-4 pointer-events-none opacity-10">
              <Sparkles className="w-16 h-16 text-brand-secondary" />
            </div>

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-16 gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center text-green-500 border border-green-200">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight text-brand-primary">
                  Proposal Secured!
                </h3>
                <p className="text-sm text-on-surface-variant font-medium">
                  We have received your facility specifications. A SparkClean advisor will contact you within 15 minutes.
                </p>
              </motion.div>
            ) : (
              <>
                <h3 className="font-headline-md text-xl md:text-2xl font-bold text-center uppercase tracking-tight text-brand-primary mb-1">
                  Secure Custom Quote
                </h3>
                <p className="text-center text-xs text-on-surface-variant mb-6 font-medium">
                  Get a detailed budget estimate in under 60 seconds
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                      <input
                        id="name"
                        type="text"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-soft-gray border border-outline-variant rounded-default pl-9 pr-3 py-3 text-sm focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition-all outline-none"
                      />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                      <input
                        id="phone"
                        type="tel"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full bg-soft-gray border border-outline-variant rounded-default pl-9 pr-3 py-3 text-sm focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      id="email"
                      type="email"
                      placeholder="Business Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-soft-gray border border-outline-variant rounded-default pl-9 pr-3 py-3 text-sm focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition-all outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Property Type
                      </label>
                      <select
                        id="propertyType"
                        value={formData.propertyType}
                        onChange={handleChange}
                        className="w-full bg-soft-gray border border-outline-variant rounded-default px-3 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-brand-secondary focus:border-transparent outline-none text-brand-primary"
                      >
                        <option>Premium Residential</option>
                        <option>Corporate Office</option>
                        <option>Airbnb / Vacation Rental</option>
                        <option>Move-In / Move-Out</option>
                        <option>Post-Construction</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Property Size
                      </label>
                      <select
                        id="propertySize"
                        value={formData.propertySize}
                        onChange={handleChange}
                        className="w-full bg-soft-gray border border-outline-variant rounded-default px-3 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-brand-secondary focus:border-transparent outline-none text-brand-primary"
                      >
                        <option>Under 1,000 sq ft</option>
                        <option>1,000 - 2,000 sq ft</option>
                        <option>2,000 - 5,000 sq ft</option>
                        <option>5,000+ sq ft</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Service Tier
                      </label>
                      <select
                        id="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        className="w-full bg-soft-gray border border-outline-variant rounded-default px-3 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-brand-secondary focus:border-transparent outline-none text-brand-primary"
                      >
                        <option>Standard Cleaning</option>
                        <option>Deep Cleaning</option>
                        <option>Move-In / Move-Out</option>
                        <option>Heavy Sanitation</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Frequency
                      </label>
                      <select
                        id="frequency"
                        value={formData.frequency}
                        onChange={handleChange}
                        className="w-full bg-soft-gray border border-outline-variant rounded-default px-3 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-brand-secondary focus:border-transparent outline-none text-brand-primary"
                      >
                        <option>Weekly (Best Value)</option>
                        <option>Bi-Weekly</option>
                        <option>Monthly</option>
                        <option>One-Time Clean</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                      Preferred Booking Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                      <input
                        id="preferredDate"
                        type="date"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        required
                        className="w-full bg-soft-gray border border-outline-variant rounded-default pl-9 pr-3 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-brand-secondary focus:border-transparent outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-2 bg-brand-secondary hover:bg-secondary-container text-white font-bold text-sm uppercase tracking-widest py-3.5 rounded-default shadow transition-all duration-200 w-full flex items-center justify-center gap-2 cursor-pointer hover:shadow-lg disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      "Securing Proposal..."
                    ) : (
                      <>
                        Secure 10% Discount
                        <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
