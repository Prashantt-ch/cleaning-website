"use client";

import React from "react";
import { motion } from "framer-motion";
import { ClipboardCopy, CalendarRange, Droplet, HeartHandshake } from "lucide-react";

interface Step {
  id: number;
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

const steps: Step[] = [
  {
    id: 1,
    number: "01",
    title: "Request Proposal",
    description: "Provide your facility size, frequency, and preferred schedules. Get a custom cost estimate in seconds.",
    icon: ClipboardCopy,
  },
  {
    id: 2,
    number: "02",
    title: "Schedule Service",
    description: "Our system matches your profile to a vetted cleaning technician crew that fits your requested hours.",
    icon: CalendarRange,
  },
  {
    id: 3,
    number: "03",
    title: "Professional Clean",
    description: " Vetted specialists arrive equipped with commercial-grade solutions to execute your custom clean protocol.",
    icon: Droplet,
  },
  {
    id: 4,
    number: "04",
    title: "Enjoy Pristine Space",
    description: "Step into a thoroughly sanitized, sparkling workspace or residence backed by our 24-hr satisfaction guarantee.",
    icon: HeartHandshake,
  },
];

export default function HowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 80 } },
  };

  return (
    <section id="process" className="py-24 px-6 md:px-margin-desktop bg-soft-gray border-b border-outline-variant">
      <div className="max-w-container-max mx-auto">
        
        {/* Section Header */}
        <div className="mb-20 border-l-4 border-brand-secondary pl-6 max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-secondary block mb-2">
            The Flow
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-brand-primary mb-4">
            How It Works
          </h2>
          <p className="text-base text-on-surface-variant font-medium">
            We have engineered our operational pipeline to require minimal effort on your part while guaranteeing maximum quality control.
          </p>
        </div>

        {/* Timeline Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 items-stretch"
        >
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-[3px] bg-brand-primary/10 -z-10">
            <div className="w-[100%] h-full bg-brand-secondary/35 origin-left scale-x-100 transition-transform duration-1000"></div>
          </div>

          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={step.id}
                variants={itemVariants}
                className="bg-white border border-outline-variant rounded-lg p-8 relative flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:border-brand-secondary group"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 bg-brand-primary group-hover:bg-brand-secondary rounded-default flex items-center justify-center text-white shadow-md transition-colors duration-300">
                      <IconComponent className="w-6 h-6 text-brand-accent group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-3xl font-black text-brand-dim text-slate-200 group-hover:text-brand-secondary/15 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="font-extrabold text-base uppercase tracking-wider text-brand-primary mb-3">
                    {step.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-on-surface-variant font-medium">
                    {step.description}
                  </p>
                </div>

                {/* Progress bar indicator within the card */}
                <div className="w-full h-1 bg-slate-100 mt-6 rounded-full overflow-hidden">
                  <div className="w-1/4 group-hover:w-full h-full bg-brand-secondary transition-all duration-500 rounded-full"></div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
