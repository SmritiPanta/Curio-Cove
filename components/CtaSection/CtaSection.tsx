// "use client";

// const CtaSection = () => {
//   return (
//     <section className="w-full bg-[#1a2035] text-white">
//       <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 lg:grid-cols-2 lg:py-24">
//         {/* Left Side*/}

//         <div className="text-center lg:text-left">
//           <p className="text-sm font-bold uppercase  text-white">
//             WHY CHOOSE US
//           </p>
//           <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
//             Get all of the latest features you need to start your new ecommerce
//             business...
//           </h2>
//           <p className="mt-6 text-lg text-white">Lorem ipsum...</p>
//         </div>

//         {/* Right Side: Form */}
//         <div className="w-full max-w-md justify-self-center lg:justify-self-end">
//           <form
//             onSubmit={(e) => e.preventDefault()}
//             className="flex flex-col gap-4"
//           >
//             <div>
//               <label htmlFor="email-cta" className="sr-only">
//                 Email Address
//               </label>
//               <input
//                 type="email"
//                 id="email-cta"
//                 name="email"
//                 placeholder="Email Address"
//                 autoComplete="email"
//                 className="w-full rounded-md border-0 bg-[#455161] px-4 py-3 text-white placeholder-slate-400 ring-1 ring-inset ring-slate-700 transition-colors focus:bg-slate-800 focus:ring-2 focus:ring-inset focus:ring-[#357D8A]"
//               />
//             </div>
//             <div>
//               <label htmlFor="password-cta" className="sr-only">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 id="password-cta"
//                 name="password"
//                 placeholder="Password"
//                 autoComplete="current-password"
//                 className="w-full rounded-md border-0 bg-[#455161] px-4 py-3 text-white placeholder-slate-400 ring-1 ring-inset ring-slate-700 transition-colors focus:bg-slate-800 focus:ring-2 focus:ring-inset focus:ring-[#357D8A]"
//               />
//             </div>
//             <button
//               type="submit"
//               className="mt-2 rounded-lg bg-[#357D8A] px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-teal-600  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#357D8A]"
//             >
//               GET STARTED
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CtaSection;

"use client";

const CtaSection = () => {
  return (
    <section className="w-full bg-[#DCC5B2] text-white">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 lg:grid-cols-2 lg:py-24">
        {/* Left Side: Updated Messaging */}
        <div className="text-center lg:text-left" data-aos="fade-right">
          <p className="text-sm font-bold uppercase tracking-wider text-[#c47b6f]">
            JOIN OUR INNER CIRCLE
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Discover treasures before anyone else.
          </h2>
          <p className="mt-6 text-lg text-white">
            Sign up for the Curio Cove newsletter to get exclusive access to new
            arrivals, stories from our artisans, and a special discount on your
            first purchase.
          </p>
        </div>

        {/* Right Side: Simplified Form */}
        <div
          className="w-full max-w-md justify-self-center lg:justify-self-end"
          data-aos="fade-left"
        >
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-4 rounded-lg bg-[#D9A299] p-8 shadow-2xl"
          >
            <h3 className="text-center text-xl font-semibold text-white">
              Get 10% Off Your First Order
            </h3>
            <div>
              <label htmlFor="email-cta" className="sr-only">
                Email Address
              </label>
              <input
                type="email"
                id="email-cta"
                name="email"
                placeholder="Enter your email address"
                autoComplete="email"
                required
                className="w-full rounded-md border-none bg-white px-4 py-3 text-gray-300 placeholder-slate-400  transition-colors   "
              />
            </div>
            {/* The password field has been removed to simplify the signup process */}
            <button
              type="submit"
              className="mt-2 rounded-lg bg-white px-6 py-3 font-semibold text-gray-400 shadow-sm transition placeholder-slate-400  "
            >
              UNLOCK MY DISCOUNT
            </button>
            <p className="text-center text-xs text-white">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
