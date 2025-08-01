// // app/components/AboutSection.tsx

// import Image from "next/image";

// import craft from "@/assets/craft.jpg";

// export default function AboutSection() {
//   return (
//     <section className="bg-white py-16 sm:py-24">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
//           <div className="flex justify-center md:justify-end">
//             <div className="relative w-80 h-80 sm:w-[450px] sm:h-[450px] rounded-full overflow-hidden">
//               <Image
//                 src={craft}
//                 alt="Crafty Corner Logo"
//                 layout="fill"
//                 objectFit="cover"
//               />
//             </div>
//           </div>

//           {/* Left Column: Text Content */}
//           <div className="text-gray-800">
//             <h1 className="font-playfair text-4xl sm:text-5xl font-bold mb-4">
//               Welcome To Curio Cove
//             </h1>
//             <div className="w-20 h-1 bg-gray-800 mb-8"></div>
//             {/* The underline */}
//             <h2 className="text-2xl font-semibold mb-4">About Us</h2>
//             <p className="text-gray-600 leading-relaxed">
//               Crafty Corner is a leading provider of Rajasthan's finest handmade
//               home decor items, including handicrafts, quilts, and dohars.
//               Established in 2020, we offer a wide range of high-quality,
//               authentic products directly from the manufacturers, delivering
//               across India. Enhance your living space with the vibrant and
//               unique craftsmanship of Rajasthan.
//             </p>
//           </div>

//           {/* Right Column: Image */}
//         </div>
//       </div>
//     </section>
//   );
// }

// app/components/AboutSection.tsx

import Image from "next/image";
import craft from "@/assets/craft.jpg";

export default function AboutSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4">
        {/* Increased the gap for better spacing on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* --- ITEM 1: IMAGE (LEFT on DESKTOP) --- */}
          {/* Added order-2 on mobile and order-1 on desktop to flip them on small screens */}
          <div className="flex justify-center md:justify-start order-2 md:order-1">
            <div className="relative w-80 h-80 sm:w-[450px] sm:h-[450px] rounded-full overflow-hidden">
              <Image
                src={craft}
                alt="Crafty Corner Logo"
                layout="fill"
                objectFit="cover"
              />
            </div>
          </div>

          {/* --- ITEM 2: TEXT (RIGHT on DESKTOP) --- */}
          {/* Added order-1 on mobile and order-2 on desktop */}
          <div className="text-gray-800 text-center md:text-left order-1 md:order-2">
            <h1 className="font-playfair text-4xl sm:text-5xl font-bold mb-4">
              Welcome To Curio Cove
            </h1>
            <div className="w-20 h-1 bg-gray-800 mb-8 mx-auto md:mx-0"></div>
            <h2 className="text-2xl font-semibold mb-4">About Us</h2>
            <p className="text-gray-600 leading-relaxed">
              Crafty Corner is a leading provider of Rajasthan's finest handmade
              home decor items, including handicrafts, quilts, and dohars.
              Established in 2020, we offer a wide range of high-quality,
              authentic products directly from the manufacturers, delivering
              across India. Enhance your living space with the vibrant and
              unique craftsmanship of Rajasthan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
