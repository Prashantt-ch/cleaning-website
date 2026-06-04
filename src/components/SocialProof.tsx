"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company?: string;
  text: string;
  stars: number;
  avatar: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Eleanor Vance",
    role: "Property Administrator",
    company: "Luxe Living Property Group",
    text: "SparkClean Pro has redefined our expectations of cleaning contractors. Their standard operating procedures are impeccable, and their personnel are always professional and secure.",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=faces",
    date: "2 days ago",
  },
  {
    id: 2,
    name: "Marcus Aurelius",
    role: "Operations Director",
    company: "Sovereign Workspace Solutions",
    text: "Managing a 10-story corporate headquarters requires strict cleanliness compliance. SparkClean Pro has consistently delivered flawless services for over three years now without a single issue.",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
    date: "1 week ago",
  },
  {
    id: 3,
    name: "Sophia Chen",
    role: "Estate Owner",
    company: "Pacific Heights Residence",
    text: "We are extremely selective about who enters our estate. SparkClean Pro's vetted, background-checked staff are the only team we trust. Meticulous and highly professional.",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces",
    date: "3 weeks ago",
  },
];

interface StatProps {
  end: number;
  suffix?: string;
  label: string;
}

function StatCounter({ end, suffix = "", label }: StatProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    
    let start = 0;
    const duration = 1500; // 1.5 seconds animation
    const stepTime = Math.abs(Math.floor(duration / end));
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 40);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [hasStarted, end]);

  return (
    <div ref={elementRef} className="flex flex-col items-center justify-center text-center p-6 border-r border-slate-100 last:border-0 md:border-r">
      <span className="text-3xl md:text-4xl font-extrabold text-brand-primary tracking-tight">
        {count}
        {suffix}
      </span>
      <span className="text-xs uppercase font-extrabold tracking-widest text-on-surface-variant mt-2">
        {label}
      </span>
    </div>
  );
}

export default function SocialProof() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 px-6 md:px-margin-desktop bg-white border-b border-outline-variant">
      <div className="max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Stats & Yelp/Google reviews badges */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-secondary block mb-2">
                Proven Excellence
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-brand-primary mb-4 leading-tight">
                Operational Records In Numbers
              </h2>
              <p className="text-sm text-on-surface-variant font-medium">
                Our strict service level compliance and staff quality control have earned the trust of premium properties and commercial workspaces alike.
              </p>
            </div>

            {/* Google Review style badge */}
            <div className="flex items-center gap-4 bg-soft-gray border border-outline-variant p-5 rounded-lg">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                <svg className="w-6 h-6 text-brand-secondary fill-brand-secondary" viewBox="0 0 24 24">
                  <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.465 0-6.277-2.812-6.277-6.277 0-3.465 2.812-6.277 6.277-6.277 1.5 0 2.87.532 3.94 1.416l3.14-3.14C18.91 2.228 15.78 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.99 0-.746-.067-1.464-.19-2.205H12.24z" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-extrabold text-sm text-brand-primary">Google Reviews</span>
                  <span className="font-bold text-xs bg-brand-secondary/15 text-brand-secondary px-2 py-0.5 rounded-full">
                    5.0 / 5.0
                  </span>
                </div>
                <div className="flex text-yellow-400 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-yellow-400" />
                  ))}
                </div>
              </div>
            </div>

            {/* Shield Check Badge */}
            <div className="flex items-center gap-4 bg-soft-gray border border-outline-variant p-5 rounded-lg">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-brand-secondary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-sm text-brand-primary block">Fully Bonded & Insured</span>
                <span className="text-xs text-on-surface-variant font-medium">
                  Comprehensive $2M general liability & workers compensation coverage.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Carousel slider */}
          <div className="lg:col-span-7 bg-soft-gray border border-outline-variant p-8 md:p-12 rounded-lg relative min-h-[380px] flex flex-col justify-between">
            <Quote className="absolute right-8 top-8 w-24 h-24 text-brand-secondary/5 pointer-events-none" />

            <div className="flex-grow flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex text-yellow-400">
                    {[...Array(testimonials[activeIndex].stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400" />
                    ))}
                  </div>

                  <p className="text-base md:text-lg italic text-brand-primary font-medium leading-relaxed">
                    &ldquo;{testimonials[activeIndex].text}&rdquo;
                  </p>

                  <div className="flex items-center gap-4 mt-4">
                    <img
                      src={testimonials[activeIndex].avatar}
                      alt={testimonials[activeIndex].name}
                      className="w-12 h-12 rounded-full border-2 border-white shadow-md object-cover"
                    />
                    <div>
                      <h4 className="font-extrabold text-sm text-brand-primary">
                        {testimonials[activeIndex].name}
                      </h4>
                      <p className="text-xs text-on-surface-variant font-medium">
                        {testimonials[activeIndex].role} &bull; <span className="font-semibold">{testimonials[activeIndex].company}</span>
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider controls */}
            <div className="flex items-center justify-between border-t border-slate-200/60 pt-6 mt-8">
              <span className="text-xs font-bold text-slate-400">
                0{activeIndex + 1} / 0{testimonials.length}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 border border-slate-300 hover:border-brand-secondary hover:text-brand-secondary text-brand-primary flex items-center justify-center rounded-default transition-colors bg-white cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 border border-slate-300 hover:border-brand-secondary hover:text-brand-secondary text-brand-primary flex items-center justify-center rounded-default transition-colors bg-white cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Counter Stats Footer Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-0 border border-outline-variant rounded-lg divide-y md:divide-y-0 divide-x-0 md:divide-x divide-outline-variant bg-white">
          <StatCounter end={15000} suffix="+" label="Homes Cleaned" />
          <StatCounter end={8000} suffix="+" label="Happy Customers" />
          <StatCounter end={12} suffix="+" label="Years Experience" />
          <StatCounter end={99} suffix=".8%" label="Satisfaction Rate" />
        </div>
      </div>
    </section>
  );
}
