"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Maria Rodriguez",
    event: "Wedding Reception",
    location: "Pasadena, CA",
    rating: 5,
    text: "The tacos were absolutely incredible! Our guests couldn't stop raving about them. The team was professional, arrived early, and made our wedding reception unforgettable. Highly recommend!",
    image: null,
  },
  {
    id: 2,
    name: "James Chen",
    event: "Corporate Event",
    location: "Downtown LA",
    rating: 5,
    text: "We've used many catering services for our company events, but Mexico Lindo stands out. The food quality is exceptional, and they handled our 200-person event flawlessly. Will definitely book again!",
    image: null,
  },
  {
    id: 3,
    name: "Sofia Martinez",
    event: "Birthday Party",
    location: "Long Beach, CA",
    rating: 5,
    text: "Best decision I made for my mom's 60th birthday! The carne asada was perfect, and the agua fresca was a hit. Everyone asked for their contact info. Thank you for making it so special!",
    image: null,
  },
  {
    id: 4,
    name: "David Thompson",
    event: "Graduation Party",
    location: "Torrance, CA",
    rating: 5,
    text: "Outstanding service from start to finish. The booking process was easy, the team communicated well, and the food exceeded expectations. My son's graduation party was a huge success!",
    image: null,
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="section-padding bg-[#1a5f3c] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6">
            <Star className="w-4 h-4 text-[#f4d35e]" fill="#f4d35e" />
            <span className="text-white/90 text-sm font-semibold uppercase tracking-wide">
              Customer Reviews
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our happy customers have
            to say about their experience with us.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="relative">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            {/* Quote Icon */}
            <Quote className="w-12 h-12 text-[#f4d35e] mb-6" />

            {/* Content */}
            <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8">
              &ldquo;{testimonials[currentIndex].text}&rdquo;
            </blockquote>

            {/* Author Info */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#1a5f3c] flex items-center justify-center text-white font-display text-xl">
                  {testimonials[currentIndex].name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonials[currentIndex].event} &bull;{" "}
                    {testimonials[currentIndex].location}
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-[#f4d35e]"
                    fill="#f4d35e"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={goToPrevious}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrentIndex(index);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-[#f4d35e] w-8"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
