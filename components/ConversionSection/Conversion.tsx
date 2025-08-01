"use client";

import React from "react";
import CountUp from "react-countup";
import Link from "next/link"; // Import the Link component
import { ArrowRight } from "lucide-react"; // Import a nice icon for the button

// Import your updated data
import { StatItem, statsData } from "./data";

export default function ConversionCtaSection() {
  return (
    // 1. Changed background to a soft, warm gray for a more premium feel
    <section className=" py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          {/* 2. Added a subtle "eyebrow" text for more context */}
          <p className="text-base font-semibold leading-7  text-[#c07e74] uppercase">
            Our Journey So Far
          </p>
          <h2 className="mt-6 text-4xl font-bold  tracking-tight text-gray-900 sm:text-5xl">
            Join a Community Built on Craft
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We're proud to connect talented artisans with people who appreciate
            quality and creativity. Every purchase supports a real maker.
          </p>
        </div>

        {/* 3. Updated the stats grid */}
        <div className="mt-16 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-8 text-center">
          {statsData.map((stat: StatItem) => (
            <div key={stat.id} className="flex flex-col items-center">
              {/* 4. Made the stats themselves the main focus */}
              <p className="text-5xl font-bold tracking-tight text-gray-900">
                <CountUp
                  enableScrollSpy
                  end={stat.count}
                  duration={3}
                  delay={0.3}
                />
                {/* Suffix is now outside CountUp for better styling control */}
                <span className="text-[#c07e74]">{stat.unit}</span>
              </p>
              <p className="mt-2 text-base leading-7 text-gray-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* 5. Added a strong Call-to-Action button */}
        <div className="mt-16 flex justify-center">
          <Link
            href="/products" // Link to your main products/shop page
            className="group inline-flex items-center justify-center rounded-full bg-[#c07e74] px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-[#db998f] focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
          >
            Explore the Collection
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
