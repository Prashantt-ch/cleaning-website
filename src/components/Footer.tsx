"use client";

import React from "react";
import { Sparkles, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-primary text-white border-t border-white/5 py-16 px-6 md:px-margin-desktop">
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/10 pb-12 mb-8">
        
        {/* Branding Info */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-default bg-brand-secondary flex items-center justify-center text-white">
              <Sparkles className="w-4.5 h-4.5 text-brand-accent animate-pulse-slow" />
            </div>
            <span className="font-headline-md text-lg font-extrabold uppercase tracking-tight">
              SparkClean <span className="text-brand-secondary">Pro</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 font-medium max-w-sm leading-relaxed">
            San Francisco's premier facility management and luxury residential cleaning agency. Operating with certified safety protocols, strict background investigations, and 100% SLA compliance.
          </p>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-300">
            Capability Scope
          </h4>
          <ul className="flex flex-col gap-2.5 text-xs font-semibold text-slate-400">
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">Residential Care</a></li>
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">Corporate Offices</a></li>
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">Industrial Deep Clean</a></li>
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">Airbnb Turnover</a></li>
            <li><a href="#services" className="hover:text-brand-secondary transition-colors">Post-Construction</a></li>
          </ul>
        </div>

        {/* Corporate Info */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-300">
            Headquarters
          </h4>
          <ul className="flex flex-col gap-3 text-xs font-semibold text-slate-400">
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-secondary shrink-0" />
              <span>100 Pine St, San Francisco, CA 94111</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand-secondary shrink-0" />
              <a href="tel:8005550199" className="hover:text-white transition-colors">(800) 555-0199</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-secondary shrink-0" />
              <a href="mailto:hello@sparkcleanpro.com" className="hover:text-white transition-colors">hello@sparkcleanpro.com</a>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright Footer */}
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
        <span>&copy; {new Date().getFullYear()} SparkClean Pro. Enterprise Facility Solutions. All Rights Reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">COI Requests</a>
        </div>
      </div>
    </footer>
  );
}
