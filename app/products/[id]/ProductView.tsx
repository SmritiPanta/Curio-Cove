// "use client"; // This component is interactive

// import { useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { Product } from "@/components/FeaturedProduct/data";

// // Import the Product type from your data file

// // This component receives the specific product as a prop
// export default function ProductView({ product }: { product: Product }) {
//   const [quantity, setQuantity] = useState(1);

//   // The rest of your JSX and logic is moved here
//   return (
//     <div className="container mx-auto max-w-6xl px-4 py-12">
//       <div className="mb-8">
//         <Link
//           href="/"
//           className="text-gray-600 hover:text-gray-900 transition-colors"
//         >
//           ← All Products
//         </Link>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
//         {/* Left Column: Product Image */}
//         <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden border">
//           <Image
//             src={product.image}
//             alt={product.name}
//             fill
//             style={{ objectFit: "cover" }}
//           />
//         </div>

//         {/* Right Column: Product Info & Actions */}
//         <div className="flex flex-col space-y-6">
//           <h1 className="text-4xl font-serif italic text-gray-800">
//             {product.name}
//           </h1>

//           <p className="text-3xl text-gray-900">{product.price}</p>

//           {/* Quantity Selector */}
//           <div className="w-full">
//             <label
//               htmlFor="quantity"
//               className="block text-sm font-medium text-gray-700 mb-2"
//             >
//               Quantity
//             </label>
//             <input
//               type="number"
//               id="quantity"
//               name="quantity"
//               min="1"
//               value={quantity}
//               onChange={(e) => setQuantity(Number(e.target.value))}
//               className="w-24 rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
//             />
//           </div>

//           {/* Action Buttons, Description, Share Links, etc. go here */}
//           {/* No changes are needed in this part of the JSX */}
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation"; // <-- Import useParams
import { products } from "@/components/FeaturedProduct/data";

// Import the full products array and the Product type

// This component now takes NO PROPS.
export default function ProductView() {
  const [quantity, setQuantity] = useState(1);

  // 1. Get the route parameters using the hook.
  // The `params` object will look like { id: 'wooden-drawer-box' }
  const params = useParams();
  const id = params.id as string; // Assert that id is a string

  // 2. Find the product data on the client side.
  const product = products.find((p) => p.id === id);

  // 3. Handle the case where the product is not found.
  // This is a client-side "not found" state.
  if (!product) {
    // You could render a "Not Found" message or redirect.
    // Calling notFound() here will show the nearest not-found.js page.
    return notFound();
  }

  // The rest of your JSX remains exactly the same.
  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <Link
          href="/"
          className="text-gray-600 hover:text-gray-900 transition-colors"
        >
          ← All Products
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden border">
          <Image
            src={product.image}
            alt={product.name}
            fill
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="flex flex-col space-y-6">
          <h1 className="text-4xl font-serif italic text-gray-800">
            {product.name}
          </h1>
          <p className="text-3xl text-gray-900">{product.price}</p>
          <div className="w-full">
            <label
              htmlFor="quantity"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Quantity
            </label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-24 rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
            />
          </div>
          {/* ... all other buttons and details ... */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="w-full px-8 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-md hover:bg-yellow-500 transition-colors shadow-sm">
              BUY NOW
            </button>
            <button className="w-full px-8 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-md hover:bg-yellow-500 transition-colors shadow-sm">
              ADD TO CART
            </button>
          </div>

          {/* Description and Details */}
          <div className="pt-6 border-t border-gray-200">
            <p className="text-gray-700 leading-relaxed mb-4">
              {product.description}
            </p>
            {/* Conditionally render the size only if it exists */}
            {product.size && (
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-gray-800">Size:</span>{" "}
                {product.size}
              </p>
            )}
          </div>

          {/* Share Links */}
          <div className="flex items-center gap-4 pt-4">
            <span className="text-sm font-medium text-gray-800">Share:</span>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Share on Facebook"
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                {/* Facebook Icon SVG */}
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Share on X"
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                {/* X (Twitter) Icon SVG */}
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
