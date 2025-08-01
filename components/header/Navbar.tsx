"use client";

import Link from "next/link";
import SearchBar from "./SearchBar";
import Cart from "@/assets/Cart";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 left-0 right-0 bg-white">
      <nav className="px-4 w-full border-b border-gray-200 relative z-40 space-y-3 py-2">
        <div className="flex items-center justify-between gap-3 md:gap-6">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              aria-label="logo"
              className=" font-playfair flex items-center justify-center space-x-2 text-primary logo-font text-3xl uppercase"
            >
              Curio Cove
            </Link>
          </div>

          {/* Search Bar */}
          <div className="w-full hidden md:block">
            <SearchBar />
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3 md:gap-6">
            <Link
              href="/"
              aria-label="logo"
              className=" hidden md:flex font-jsmath   items-center justify-center space-x-2 text-primary logo-font text-lg"
            >
              About
            </Link>

            <Link
              href="/"
              aria-label="logo"
              className=" hidden md:flex   items-center justify-center space-x-2 text-primary logo-font text-lg "
            >
              Contact
            </Link>
            {/* Cart Button */}
            <button className=" hidden md:flex  relative text-gray-500 hover:text-gray-700 transition-colors">
              <Cart />
            </button>

            {/* Auth Section */}

            <button
              onClick={() => "/sign-in"}
              aria-label="Login"
              className=" text-sm text-gray-700 hover:text-gray-900 font-normal transition-colors border border-gray-400 rounded-md py-2 px-4 whitespace-nowrap"
            >
              Sign In
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
