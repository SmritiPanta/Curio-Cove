// "use client";

// import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
// import { FormInput } from "lucide-react";

// import { ElementRef, FormEvent, useEffect, useRef, useState } from "react";

// export default function SearchBar({
//   onSubmit,
// }: {
//   onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
// }) {
//   function highlightSubstringInSearchResults(query: string, result: string) {
//     const regex = new RegExp(query, "gi");
//     return result.replace(
//       regex,
//       (match) => `<span class="bg-primary/10">${match}</span>`
//     );
//   }

//   return (
//     <div className="w-full relative">
//       <FormInput method="get" className="flex h-10 group relative">
//         <input
//           type="text"
//           name="q"
//           placeholder="What are you looking for?"
//           className="w-full rounded-lg peer border-none bg-[#F5F5F5] text-sm focus:ring-0"
//         />
//         <button
//           type="submit"
//           className="h-full absolute right-0 top-0 py-2 px-4"
//         >
//           <MagnifyingGlassIcon width="20" color="#414141" />
//         </button>
//       </FormInput>
//     </div>
//   );
// }

// components/SearchBar.tsx

"use client";

// 1. Import the correct Search icon from lucide-react
import { Search } from "lucide-react";

// 2. The props can remain the same
interface SearchBarProps {
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  // The default behavior of a form's onSubmit is to refresh the page.
  // If no onSubmit prop is passed, we can define a simple handler here
  // or let the form use its native behavior.
  // For a simple search that navigates to a search page, native behavior is often fine.

  return (
    // 3. Use a standard <form> tag instead of <FormInput>
    <form
      method="get"
      action="/search" // Define where the form should submit to
      onSubmit={onSubmit} // Pass the optional onSubmit prop here
      className="w-full flex h-10 group relative"
    >
      <input
        type="text"
        name="q" // This name will become the query parameter, e.g., /search?q=...
        placeholder="What are you looking for?"
        className="w-full rounded-lg peer border-none bg-[#F5F5F5] text-sm focus:ring-0 pl-4 pr-12" // Added padding
      />
      <button
        type="submit"
        className="h-full absolute right-0 top-0 py-2 px-4 rounded-r-lg hover:bg-gray-200 transition-colors"
        aria-label="Submit search"
      >
        {/* 4. Use the Search icon from lucide-react for consistency */}
        <Search className="w-5 h-5 text-gray-500" />
      </button>
    </form>
  );
}
