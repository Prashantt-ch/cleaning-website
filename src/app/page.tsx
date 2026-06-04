"use client";

import React, { useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import SocialProof from "@/components/SocialProof";
import BeforeAfter from "@/components/BeforeAfter";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import QuoteEstimator from "@/components/QuoteEstimator";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import FloatingCallButton from "@/components/FloatingCallButton";
import StickyQuoteButton from "@/components/StickyQuoteButton";

export default function Home() {
  
  // Coordinator for scrolling actions
  const scrollToEstimator = () => {
    const el = document.getElementById("estimator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleServiceSelect = (serviceName: string) => {
    scrollToEstimator();
    // Dynamically find range inputs or select boxes and set them if needed
    const select = document.getElementById("propertyType") as HTMLSelectElement;
    if (select) {
      if (serviceName.includes("Office")) {
        select.value = "Corporate Office";
      } else if (serviceName.includes("Airbnb")) {
        select.value = "Airbnb / Vacation Rental";
      } else if (serviceName.includes("Post")) {
        select.value = "Post-Construction";
      } else if (serviceName.includes("Move")) {
        select.value = "Move-In / Move-Out";
      } else {
        select.value = "Premium Residential";
      }
      // Trigger native change event to update react state
      const event = new Event("change", { bubbles: true });
      select.dispatchEvent(event);
    }
  };

  const handlePlanSelect = (planDescription: string) => {
    scrollToEstimator();
    // Auto-select type based on plan
    const typeSelect = document.getElementById("propertyType") as HTMLSelectElement;
    const tierSelect = document.getElementById("serviceType") as HTMLSelectElement;
    
    if (typeSelect && tierSelect) {
      if (planDescription.includes("COMMERCIAL")) {
        typeSelect.value = "Corporate Office";
      } else {
        typeSelect.value = "Premium Residential";
      }

      if (planDescription.includes("Deep") || planDescription.includes("Elite") || planDescription.includes("Industrial")) {
        tierSelect.value = "Deep Cleaning";
      } else {
        tierSelect.value = "Standard Cleaning";
      }

      // Dispatch events
      typeSelect.dispatchEvent(new Event("change", { bubbles: true }));
      tierSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }
  };

  const handleBookEstimate = (tierName: string, size: string) => {
    // Scroll to contact form or main quote form
    const el = document.getElementById("quote-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      
      // Auto fill hero form inputs if scrolled back up
      const nameInput = document.getElementById("name") as HTMLInputElement;
      if (nameInput) {
        nameInput.focus();
      }
    }
  };

  const handleQuoteSubmitSuccess = () => {
    // Log action or run side-effects on successful quote conversion
    console.log("Proposal secured successfully");
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Sticky Top Navigation Bar */}
      <Navbar onQuoteClick={scrollToEstimator} />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Hero Banner with Integrated Quote Form */}
        <Hero onQuoteSubmitSuccess={handleQuoteSubmitSuccess} />

        {/* Services Bento Grid */}
        <Services onServiceSelect={handleServiceSelect} />

        {/* Social Proof Slider & Google Reviews Badge & Count statistics */}
        <SocialProof />

        {/* Interactive Image Gallery Comparison Slider */}
        <BeforeAfter />

        {/* Step-based process Timeline */}
        <HowItWorks />

        {/* Dynamic Calculator Price Estimator */}
        <QuoteEstimator onBookEstimate={handleBookEstimate} />

        {/* Custom Pricing Grid Packages */}
        <Pricing onPlanSelect={handlePlanSelect} />

        {/* Smooth Accordions FAQ */}
        <FAQ />

        {/* Contact Coordinates & Inquiries Form & Map */}
        <Contact />
      </main>

      {/* Footer Branding & Links */}
      <Footer />

      {/* Floating Micro-Interactions Overlays */}
      <Chatbot />
      <ExitIntentPopup />
      <FloatingCallButton />
      <StickyQuoteButton onClick={scrollToEstimator} />
    </div>
  );
}
