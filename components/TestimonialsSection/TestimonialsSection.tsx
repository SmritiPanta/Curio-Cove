"use client";

import { useState } from "react";
import Image from "next/image";
import { testimonialsData } from "./data";
import StarRating from "./StarRating";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

import SegmentIcon from "@/assets/SegmentIcon";
import ChatIcon from "@/assets/ChatIcon";

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonialsData.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonialsData.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section className="relative w-full overflow-hidden bg-white py-20 lg:py-28">
      <div className="absolute left-0 top-20 -z-10 h-24 w-24 rounded-tl-full bg-cyan-200/50"></div>
      <div className="absolute bottom-0 right-0 -z-10 h-32 w-32 rounded-br-full bg-cyan-200/50"></div>

      <div className="container mx-auto max-w-7xl px-4">
        <h1 className="  mb-4 text-center text-lg text-[#c07e74] font-bold tracking-tight">
          TESTIMONIALS
        </h1>
        <h2 className=" font-playfair mb-12 text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Check what our clients are saying
        </h2>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Side: Image Carousel */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="relative rounded-2xl  p-4 pt-10">
              <Image
                key={currentTestimonial.id}
                src={currentTestimonial.authorImage}
                alt={currentTestimonial.authorName}
                width={500}
                height={600}
                className="animate-fade-in rounded-xl object-cover"
              />

              <button
                onClick={handlePrev}
                className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-3 shadow-lg transition hover:bg-slate-100"
              >
                <ChevronLeftIcon className="h-6 w-6 text-slate-700" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-3 shadow-lg transition hover:bg-slate-100"
              >
                <ChevronRightIcon className="h-6 w-6 text-slate-700" />
              </button>
            </div>
          </div>

          {/* Right Side: Testimonial Text */}
          <div
            key={currentTestimonial.id}
            className="animate-fade-in text-center lg:text-left"
          >
            <ChatIcon className="mx-auto h-12 w-12 text-orange-500 lg:mx-0" />
            <div className="mt-4 flex justify-center lg:justify-start">
              <StarRating rating={currentTestimonial.rating} />
            </div>
            <blockquote className="mt-6 text-xl font-semibold leading-relaxed text-slate-800 md:text-2xl max-w-[454px]">
              {currentTestimonial.quote}
            </blockquote>
            <div className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row lg:justify-start lg:gap-8">
              <div>
                <p className="font-bold text-slate-900">
                  {currentTestimonial.authorName}
                </p>
                <p className="text-sm text-slate-500">
                  {currentTestimonial.authorTitle}
                </p>
              </div>
              <div className="h-8 w-px bg-slate-300 hidden md:block"></div>

              <SegmentIcon />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
