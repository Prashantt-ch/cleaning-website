"use client";

import React from "react";
import { motion } from "framer-motion";
import { Home, Sparkles, Key, Building2, CalendarDays, Hammer, ArrowRight } from "lucide-react";

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  accentColor: string;
  size: "small" | "large";
}

const servicesList: ServiceItem[] = [
  {
    id: 1,
    title: "Residential Cleaning",
    description: "Rigorous dusting, sanitization, and organizational maintenance for high-end homes and estates.",
    icon: Home,
    accentColor: "bg-brand-secondary",
    size: "small",
  },
  {
    id: 2,
    title: "Deep Cleaning",
    description: "An intensive top-to-bottom sanitization process targetting hidden spaces, baseboards, filters, and major appliances.",
    icon: Sparkles,
    accentColor: "bg-brand-accent",
    size: "large",
  },
  {
    id: 3,
    title: "Move-In / Move-Out Cleaning",
    description: "Ensure security deposits are fully returned and new spaces are perfectly disinfected for immediate vacancy.",
    icon: Key,
    accentColor: "bg-brand-secondary",
    size: "small",
  },
  {
    id: 4,
    title: "Office & Facility Cleaning",
    description: "SLA-driven maintenance plans for corporate facilities, lobbies, retail hubs, and high-traffic workspaces.",
    icon: Building2,
    accentColor: "bg-brand-accent",
    size: "large",
  },
  {
    id: 5,
    title: "Airbnb & Vacation Clean",
    description: "Fast-turnaround guest turnover sanitation including linens management, inventory check, and custom amenity staging.",
    icon: CalendarDays,
    accentColor: "bg-brand-secondary",
    size: "small",
  },
  {
    id: 6,
    title: "Post-Construction Clean",
    description: "Detailed drywall dust extraction, glass detailing, paint speck removal, and micro-particle vacuuming.",
    icon: Hammer,
    accentColor: "bg-brand-accent",
    size: "small",
  },
];

interface ServicesProps {
  onServiceSelect: (serviceName: string) => void;
}

export default function Services({ onServiceSelect }: ServicesProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  };

  return (
    <section id="services" className="py-24 px-6 md:px-margin-desktop bg-soft-gray border-b border-outline-variant">
      <div className="max-w-container-max mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 border-l-4 border-brand-secondary pl-6 max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-secondary block mb-2">
            Our Offerings
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-brand-primary mb-4">
            Rigorous Capability Portfolio
          </h2>
          <p className="text-base text-on-surface-variant font-medium">
            Strategic sanitation protocols and facility maintenance tailored to match the highest quality standards of residential and commercial spaces.
          </p>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {servicesList.map((service) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className={`bg-white p-8 border border-outline-variant hover:border-brand-secondary hover:shadow-2xl transition-all duration-300 group flex flex-col gap-6 relative overflow-hidden rounded-lg ${
                  service.size === "large" ? "lg:col-span-2" : "col-span-1"
                }`}
              >
                {/* Visual Accent Top Bar */}
                <div className={`absolute top-0 left-0 w-full h-1 bg-transparent group-hover:${service.accentColor} transition-colors duration-300`}></div>
                
                {/* Icon Container */}
                <div className="w-14 h-14 bg-brand-primary flex items-center justify-center text-white rounded-default shadow-md group-hover:bg-brand-secondary group-hover:scale-105 transition-all duration-300">
                  <IconComponent className="w-6 h-6 text-brand-accent group-hover:text-white transition-colors" />
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <h3 className="font-extrabold text-lg text-brand-primary uppercase tracking-wide mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant font-medium">
                    {service.description}
                  </p>
                </div>

                {/* Learn More / CTA Link */}
                <button
                  onClick={() => onServiceSelect(service.title)}
                  className="text-brand-secondary font-bold text-xs uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all outline-none mt-4 cursor-pointer text-left w-fit"
                >
                  Request Proposal
                  <ArrowRight className="w-4 h-4 text-brand-accent transition-transform duration-200" />
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
