import React from "react";

import { CheckCircle } from "lucide-react";
import MobileIcon from "@/assets/MobileIcon";
import EcomIcon from "@/assets/EcomIcon";
import WebIcon from "@/assets/WebIcon";
import Image from "next/image";

import hero from "@/assets/hero.jpg";

export default function HeroSection() {
  return (
    <div className=" text-gray-800 mt-8 ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <main className="py-16 md:py-4">
          <div className="grid lg:grid-cols-2  gap-32 items-center">
            {/* Left Column */}

            <div className="text-center lg:text-left ">
              <p className="font-semibold text-black mt-8 lg:mt-0">
                "From Our Hands to Your Home.
              </p>
              <h1 className=" font-playfair py-8 text-4xl md:text-4xl lg:text-5xl font-bold my-4 leading-tight text-gray-900">
                Discover a World of Artisan Craftsmanship.
              </h1>
              <p className="text-black mb-8 max-w-lg mx-auto lg:mx-0">
                Welcome to Crafty Corner, your destination for authentic,
                handcrafted goods. Each piece in our curated collection tells a
                story, made with passion and skill by talented artisans. Forget
                mass-produced—find something that truly speaks to you.
              </p>

              {/* <div className="bg-white p-1.5 rounded-lg shadow-sm flex items-center max-w-lg mx-auto lg:mx-0 border border-gray-200 focus-within:ring-2 focus-within:ring-[#2D7A6C] transition">
                <div className="w-full pl-3">
                  <label htmlFor="email" className="text-xs text-gray-400">
                    Join our newsletter for exclusive offers.
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full bg-transparent text-gray-800 font-medium focus:outline-none placeholder:font-bold placeholder:text-gray-500"
                  />
                </div>
                <button className="bg-[#c07e74] text-white px-12 py-3  font-semibold whitespace-nowrap hover:bg-opacity-90 transition-colors flex-shrink-0">
                  Subscribe
                </button>
              </div> */}

              <div className="bg-white p-1.5 rounded-lg shadow-sm flex items-center max-w-lg mx-auto lg:mx-0 border border-gray-200 focus-within:ring-2 focus-within:ring-[#2D7A6C] transition">
                {/* Input Wrapper */}
                <div className="w-full pl-3">
                  <label htmlFor="email" className="text-xs text-gray-400">
                    Join our newsletter for exclusive offers.
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full bg-transparent text-gray-800 font-medium focus:outline-none placeholder:font-bold placeholder:text-gray-500"
                  />
                </div>

                {/* Button with responsive padding */}
                <button className="bg-[#c07e74] text-white px-6 md:px-12 py-3 font-semibold whitespace-nowrap hover:bg-opacity-90 transition-colors flex-shrink-0 rounded-r-md">
                  Subscribe
                </button>
              </div>

              <div className="flex justify-center lg:justify-start gap-6 mt-6 text-sm text-gray-600">
                <span className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-[#D9A299]" />
                  Free Register
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-[#D9A299]" />
                  Great Service
                </span>
              </div>
            </div>

            {/* Right Column: Image */}
            <div className=" hidden lg:block relative  items-center justify-center mt-8 lg:mt-0 ">
              <Image
                src={hero}
                alt="SaaS dashboard illustration showing graphs and metrics for an ecommerce platform"
                width={945}
                height={685}
                priority
                className="w-[550px] -rotate-6  rounded-lg "
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
