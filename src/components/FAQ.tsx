"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: 1,
    question: "Do you utilize eco-friendly or industrial-grade supplies?",
    answer: "Yes, we customize our supply protocols per property. For corporate facilities, we utilize EPA-approved, industrial-grade cleaning agents that meet all regulatory standards. For luxury estates, we prioritize organic, green-certified products that are safe for pets and children.",
  },
  {
    id: 2,
    question: "What are your personnel vetting procedures?",
    answer: "We implement the most rigorous security screening in the industry. All personnel undergo double-layer background investigations (federal and state level), credential validation, and full identity verification. Staff also complete 80+ hours of custom operational training before deployment.",
  },
  {
    id: 3,
    question: "Are you fully licensed, bonded, and insured?",
    answer: "Absolutely. SparkClean Pro carries a comprehensive $2,000,000 general liability policy, full workers' compensation coverage, and security bonding. We can immediately issue Certificates of Insurance (COIs) to building owners and commercial facility managers upon request.",
  },
  {
    id: 4,
    question: "What happens if I am not satisfied with a clean?",
    answer: "We stand behind our services with a 100% Satisfaction Guarantee. If any aspect of our service fails to match your custom SLA protocol, contact us within 24 hours, and we will dispatch a supervisor crew to reclean the zone free of charge.",
  },
  {
    id: 5,
    question: "How do you handle key access and security codes?",
    answer: "Security is our top priority. Keys are stored in a double-locked vault at our central office, tracked with unique digital barcodes, and only issued to authorized cleaning crews on their scheduled clean days. Lockbox credentials and security codes are encrypted in our CRM.",
  },
  {
    id: 6,
    question: "What are your cancellation and rescheduling terms?",
    answer: "We offer maximum schedule flexibility. Residential cleanings can be rescheduled or cancelled up to 24 hours prior to service without charge. For commercial contract accounts, standard Service Level Agreements govern modifications, typically requiring 30 days notice for complete adjustments.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 px-6 md:px-margin-desktop bg-[#F8FAFC] border-b border-outline-variant">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <HelpCircle className="w-8 h-8 text-brand-secondary" />
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-secondary">
            Inquiries & Vetting
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-brand-primary">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-on-surface-variant font-medium max-w-xl">
            Detailed information regarding our standard operating compliance, safety protocols, and billing questions.
          </p>
        </div>

        {/* Accordions Container */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`bg-white border rounded-lg overflow-hidden transition-all duration-300 ${
                  isOpen ? "border-brand-secondary shadow-md" : "border-outline-variant hover:border-slate-300"
                }`}
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full text-left p-6 md:p-8 flex justify-between items-center focus:outline-none outline-none cursor-pointer"
                >
                  <span className="font-extrabold text-sm md:text-base text-brand-primary uppercase tracking-wide pr-4 select-none">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? "bg-brand-secondary text-white" : "bg-slate-100 text-brand-primary"
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Accordion Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0 border-t border-slate-100 text-xs md:text-sm text-on-surface-variant leading-relaxed font-medium">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
