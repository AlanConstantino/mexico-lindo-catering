"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Gallery images - update these paths based on your images
const galleryItems = [
  { type: "image", src: "/images/spread.jpg", alt: "Taco spread" },
  { type: "image", src: "/images/tacos.jpg", alt: "Delicious tacos" },
  { type: "image", src: "/images/setup.jpg", alt: "Event setup" },
  { type: "image", src: "/images/catering.jpg", alt: "Catering service" },
];

export function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? galleryItems.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) =>
      prev === galleryItems.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="gallery" className="py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-display text-center text-[#006341] mb-12">
          Gallery
        </h2>

        <div className="relative">
          {/* Main Image */}
          <div className="relative aspect-[4/3] bg-black rounded-xl overflow-hidden shadow-2xl">
            <Image
              src={galleryItems[currentIndex].src}
              alt={galleryItems[currentIndex].alt}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} className="text-[#006341]" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
            aria-label="Next image"
          >
            <ChevronRight size={24} className="text-[#006341]" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {galleryItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex
                    ? "bg-[#006341]"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
