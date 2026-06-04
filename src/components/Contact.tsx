"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  
  const [submitting, setSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      // Save contact message
      const currentMessages = JSON.parse(localStorage.getItem("sparkclean_messages") || "[]");
      const newMessage = { ...formData, id: Date.now(), dateCreated: new Date().toISOString() };
      localStorage.setItem("sparkclean_messages", JSON.stringify([...currentMessages, newMessage]));

      setSubmitting(false);
      setIsSuccess(true);
      
      confetti({
        particleCount: 50,
        spread: 60,
        colors: ["#3B82F6", "#06B6D4"],
      });

      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      }, 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-margin-desktop bg-white">
      <div className="max-w-container-max mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 border-l-4 border-brand-secondary pl-6 max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-secondary block mb-2">
            Connect
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-brand-primary mb-4">
            Contact Operations
          </h2>
          <p className="text-base text-on-surface-variant font-medium">
            Reach out to our administrative team or send an inquiry to establish a new recurring facility Service Level Agreement.
          </p>
        </div>

        {/* Form and Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side: Contact Details & Map */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              
              {/* Phone Detail */}
              <a
                href="tel:8005550199"
                className="flex items-start gap-4 p-5 bg-soft-gray border border-outline-variant rounded-lg hover:border-brand-secondary transition-colors group"
              >
                <div className="w-10 h-10 bg-brand-primary group-hover:bg-brand-secondary rounded-default flex items-center justify-center text-white shrink-0 shadow-sm transition-colors duration-300">
                  <Phone className="w-4 h-4 text-brand-accent group-hover:text-white" />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant mb-1">
                    Hotline (Toll Free)
                  </span>
                  <span className="font-extrabold text-sm text-brand-primary">
                    (800) 555-0199
                  </span>
                </div>
              </a>

              {/* Email Detail */}
              <a
                href="mailto:hello@sparkcleanpro.com"
                className="flex items-start gap-4 p-5 bg-soft-gray border border-outline-variant rounded-lg hover:border-brand-secondary transition-colors group"
              >
                <div className="w-10 h-10 bg-brand-primary group-hover:bg-brand-secondary rounded-default flex items-center justify-center text-white shrink-0 shadow-sm transition-colors duration-300">
                  <Mail className="w-4 h-4 text-brand-accent group-hover:text-white" />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant mb-1">
                    Electronic Mail
                  </span>
                  <span className="font-extrabold text-sm text-brand-primary break-all">
                    hello@sparkcleanpro.com
                  </span>
                </div>
              </a>

              {/* Address Detail */}
              <div className="flex items-start gap-4 p-5 bg-soft-gray border border-outline-variant rounded-lg group">
                <div className="w-10 h-10 bg-brand-primary rounded-default flex items-center justify-center text-white shrink-0 shadow-sm">
                  <MapPin className="w-4 h-4 text-brand-accent" />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant mb-1">
                    Central Office
                  </span>
                  <span className="font-extrabold text-sm text-brand-primary">
                    100 Pine St, San Francisco, CA 94111
                  </span>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-4 p-5 bg-soft-gray border border-outline-variant rounded-lg group">
                <div className="w-10 h-10 bg-brand-primary rounded-default flex items-center justify-center text-white shrink-0 shadow-sm">
                  <Clock className="w-4 h-4 text-brand-accent" />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant mb-1">
                    Operational Hours
                  </span>
                  <span className="font-extrabold text-sm text-brand-primary block">
                    Mon - Fri: 7:00 AM - 10:00 PM
                  </span>
                  <span className="font-extrabold text-sm text-brand-primary block mt-0.5">
                    Sat - Sun: 8:00 AM - 8:00 PM
                  </span>
                </div>
              </div>

            </div>

            {/* Embedded Google Maps Placeholder */}
            <div className="w-full h-56 border border-outline-variant rounded-lg overflow-hidden shadow-sm relative">
              <iframe
                title="SparkClean Pro Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3152.923891461427!2d-122.40237732360256!3d37.79250007297887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808580625a6b0c23%3A0xc39f8f4115456fbd!2s100%20Pine%20St%20%231250%2C%20San%20Francisco%2C%20CA%2094111!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                className="w-full h-full border-0 grayscale opacity-85 hover:grayscale-0 transition-all duration-300"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Right Side: Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-soft-gray p-8 border border-outline-variant rounded-lg relative overflow-hidden h-full">
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center text-center py-20 gap-4 h-full">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center text-green-500 border border-green-200">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold uppercase tracking-tight text-brand-primary">
                    Transmission Successful
                  </h3>
                  <p className="text-sm text-on-surface-variant font-medium max-w-sm">
                    Thank you. Your message has been received by our staff. An operations manager will reply to your email shortly.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-extrabold uppercase tracking-wide text-brand-primary mb-6">
                    Inquire Online
                  </h3>
                  
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                          Full Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Eleanor Vance"
                          className="w-full bg-white border border-outline-variant rounded-default px-4 py-3 text-sm focus:ring-2 focus:ring-brand-secondary focus:border-transparent outline-none text-brand-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="name@organization.com"
                          className="w-full bg-white border border-outline-variant rounded-default px-4 py-3 text-sm focus:ring-2 focus:ring-brand-secondary focus:border-transparent outline-none text-brand-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Subject / Department
                      </label>
                      <input
                        id="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        placeholder="Facility SLA Setup Inquiry"
                        className="w-full bg-white border border-outline-variant rounded-default px-4 py-3 text-sm focus:ring-2 focus:ring-brand-secondary focus:border-transparent outline-none text-brand-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                        Specification Message
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Describe your cleaning requirements, facility coordinates, and preferred weekly times..."
                        className="w-full bg-white border border-outline-variant rounded-default px-4 py-3 text-sm focus:ring-2 focus:ring-brand-secondary focus:border-transparent outline-none text-brand-primary resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="bg-brand-primary hover:bg-brand-primary/95 text-white font-bold text-sm uppercase tracking-widest py-4 px-8 rounded-default shadow hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer w-fit self-end disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        "Transmitting..."
                      ) : (
                        <>
                          Transmit Message
                          <Send className="w-4 h-4 text-brand-accent" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
