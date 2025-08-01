// // // 1. THIS IS NOW A CLIENT COMPONENT
// // "use client";

// // import { useState } from "react"; // 2. Import useState for interactivity

// // import Image from "next/image";
// // import Link from "next/link";
// // import { notFound } from "next/navigation";
// // import { products } from "@/components/FeaturedProduct/data";

// // export async function generateStaticParams() {
// //   // It returns an array of params for each page
// //   // e.g. [ { id: 'wooden-drawer-box' }, { id: 'peacock-table' } ]
// //   return products.map((product) => ({
// //     id: product.id,
// //   }));
// // }

// // export default function ProductDetailPage({
// //   params,
// // }: {
// //   params: { id: string };
// // }) {
// //   // 3. State for the quantity input
// //   const [quantity, setQuantity] = useState(1);

// //   const { id } = params;
// //   const product = products.find((p) => p.id === id);

// //   if (!product) {
// //     notFound();
// //   }

// //   return (
// //     <div className="container mx-auto max-w-6xl px-4 py-12">
// //       <div className="mb-8">
// //         <Link
// //           href="/"
// //           className="text-gray-600 hover:text-gray-900 transition-colors"
// //         >
// //           ← All Products
// //         </Link>
// //       </div>

// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
// //         {/* Left Column: Product Image */}
// //         <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden border">
// //           <Image
// //             src={product.image}
// //             alt={product.name}
// //             fill
// //             style={{ objectFit: "cover" }}
// //           />
// //         </div>

// //         {/* Right Column: Product Info & Actions */}
// //         <div className="flex flex-col space-y-6">
// //           <h1 className="text-4xl font-serif italic text-gray-800">
// //             {product.name}
// //           </h1>

// //           <p className="text-3xl text-gray-900">{product.price}</p>

// //           {/* Quantity Selector */}
// //           <div className="w-full">
// //             <label
// //               htmlFor="quantity"
// //               className="block text-sm font-medium text-gray-700 mb-2"
// //             >
// //               Quantity
// //             </label>
// //             <input
// //               type="number"
// //               id="quantity"
// //               name="quantity"
// //               min="1"
// //               value={quantity}
// //               onChange={(e) => setQuantity(Number(e.target.value))}
// //               className="w-24 rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500"
// //             />
// //           </div>

// //           {/* Action Buttons */}
// //           <div className="flex flex-col sm:flex-row gap-4">
// //             <button className="w-full px-8 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-md hover:bg-yellow-500 transition-colors">
// //               BUY NOW
// //             </button>
// //             <button className="w-full px-8 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-md hover:bg-yellow-500 transition-colors">
// //               ADD TO CART
// //             </button>
// //           </div>

// //           {/* Short Description / Details */}
// //           <div className="pt-4 border-t border-gray-200">
// //             <p className="text-gray-700 leading-relaxed mb-4">
// //               {product.description}
// //             </p>
// //             {product.size && (
// //               <p className="text-sm text-gray-600">
// //                 <span className="font-semibold">Size:</span> {product.size}
// //               </p>
// //             )}
// //           </div>

// //           {/* Share Links */}
// //           <div className="flex items-center gap-4 pt-4">
// //             <span className="text-sm font-medium text-gray-700">Share:</span>
// //             <div className="flex gap-3">
// //               <a
// //                 href="#"
// //                 aria-label="Share on Facebook"
// //                 className="text-gray-500 hover:text-gray-900"
// //               >
// //                 {/* Facebook Icon SVG */}
// //                 <svg
// //                   className="w-6 h-6"
// //                   fill="currentColor"
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
// //                 </svg>
// //               </a>
// //               <a
// //                 href="#"
// //                 aria-label="Share on X"
// //                 className="text-gray-500 hover:text-gray-900"
// //               >
// //                 {/* X Icon SVG */}
// //                 <svg
// //                   className="w-6 h-6"
// //                   fill="currentColor"
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
// //                 </svg>
// //               </a>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // This file is a Server Component. NO "use client".

// import { notFound } from "next/navigation";
// import ProductView from "./ProductView"; // Your Client Component
// import { products } from "@/components/FeaturedProduct/data";

// // This function is essential for static generation and is correct.
// export async function generateStaticParams() {
//   return products.map((product) => ({
//     id: product.id,
//   }));
// }

// // --- THE FIX IS HERE ---
// // 1. Mark the function `async`.
// // 2. Do NOT create a custom `type Props`.
// // 3. Use the simplest inline type `{ params: { id: string } }`.
// // This combination is the key.
// export default async function ProductDetailPage({
//   params,
// }: {
//   params: { id: string };
// }) {
//   const { id } = params;

//   // Find the product data on the server.
//   const product = products.find((p) => p.id === id);

//   // If no product, show the 404 page.
//   if (!product) {
//     notFound();
//   }

//   // Render the Client Component and pass the product data as a prop.
//   return <ProductView product={product} />;
// }

// NO "use client". This is a Server Component.

// Import the client component.
import { products } from "@/components/FeaturedProduct/data";
import ProductView from "./ProductView";

// This function is still needed for static generation.
// This is server-side and should not cause issues.

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

// The entire page component is now just this.
// It takes NO PROPS. It just renders the client component.
export default function ProductDetailPage() {
  return <ProductView />;
}
