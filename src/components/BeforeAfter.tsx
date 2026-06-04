"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, X, MoveHorizontal } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  imgUrl: string;
  description: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Executive Conference Room",
    category: "Office",
    imgUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80",
    description: "Full sanitization, leather polishing, and window detailing.",
  },
  {
    id: 2,
    title: "Sleek Culinary Kitchen",
    category: "Residential",
    imgUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
    description: "Degreasing ventilation hoods, stainless steel polishing, and floor sealing.",
  },
  {
    id: 3,
    title: "Minimalist Master Bath",
    category: "Residential",
    imgUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80",
    description: "Deep steam sanitization of tile grout and calcium deposit removal.",
  },
  {
    id: 4,
    title: "Luxury Lounge & Living Room",
    category: "Residential",
    imgUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&auto=format&fit=crop&q=80",
    description: "Upholstery vacuuming, hardwood conditioning, and fixture dusting.",
  },
];

export default function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  // Handle Slider Drag Logic
  const handleMove = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <section id="gallery" className="py-24 px-6 md:px-margin-desktop bg-white border-b border-outline-variant">
      <div className="max-w-container-max mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 border-l-4 border-brand-secondary pl-6 max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-secondary block mb-2">
            Visual Proof
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-brand-primary mb-4">
            Operational Clean Outcomes
          </h2>
          <p className="text-base text-on-surface-variant font-medium">
            Drag the slider below to compare a facility room before and after our signature industrial deep cleaning process.
          </p>
        </div>

        {/* Central Before/After Interactive Slider */}
        <div className="w-full max-w-4xl mx-auto h-[400px] md:h-[500px] border border-outline-variant bg-soft-gray relative overflow-hidden rounded-lg shadow-xl mb-16">
          <div
            ref={sliderRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            className="ba-slider"
          >
            {/* After Image (Background) */}
            <div className="absolute inset-0 bg-brand-primary">
              <img
                alt="After Professional Cleaning"
                className="w-full h-full object-cover select-none"
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              />
              <span className="absolute top-6 right-6 z-10 text-xs font-bold uppercase tracking-wider bg-brand-primary/80 text-white py-1.5 px-4 rounded-full border border-white/10 backdrop-blur-sm">
                Post-Operation (Clean)
              </span>
            </div>

            {/* Before Image (Foreground overlay) */}
            <div
              className="ba-before"
              style={{ width: `${sliderPos}%` }}
            >
              <div className="absolute inset-0 w-[800px] md:w-[896px] h-full">
                <img
                  alt="Before Professional Cleaning"
                  className="w-full h-full object-cover select-none filter brightness-90 contrast-125"
                  src="https://images.unsplash.com/photo-1584622781564-1d987f7333c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                />
                <span className="absolute top-6 left-6 z-10 text-xs font-bold uppercase tracking-wider bg-brand-primary/80 text-white py-1.5 px-4 rounded-full border border-white/10 backdrop-blur-sm">
                  Pre-Operation (Dirty)
                </span>
              </div>
            </div>

            {/* Drag Handle */}
            <div
              className="ba-handle"
              style={{ left: `${sliderPos}%` }}
            >
              <MoveHorizontal className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div>
          <h3 className="text-xl font-extrabold uppercase tracking-wide text-brand-primary mb-8 text-center md:text-left">
            Recent Project Cleanings
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveImage(item.imgUrl)}
                className="bg-soft-gray border border-outline-variant rounded-lg overflow-hidden group cursor-pointer hover:border-brand-secondary transition-all duration-300"
              >
                {/* Image Wrapper */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.imgUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-brand-primary/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-primary shadow-lg">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="absolute bottom-3 left-3 bg-brand-primary/80 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
                    {item.category}
                  </span>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h4 className="font-extrabold text-sm text-brand-primary uppercase tracking-wide mb-1 group-hover:text-brand-secondary transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fullscreen Lightbox Overlay */}
        <AnimatePresence>
          {activeImage && (
            <div className="fixed inset-0 z-55 bg-brand-primary/95 flex items-center justify-center p-4">
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-6 right-6 text-white hover:text-brand-secondary p-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              <div
                className="max-w-4xl max-h-[80vh] w-full h-full flex items-center justify-center"
                onClick={() => setActiveImage(null)}
              >
                <img
                  src={activeImage}
                  alt="Expanded cleaning portfolio"
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl border border-white/10"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
