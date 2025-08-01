import { StaticImageData } from "next/image";

import pp1 from "@/assets/pp1.jpg";
import pp2 from "@/assets/pp2.jpg";
import pp3 from "@/assets/pp3.jpg";
import pp4 from "@/assets/pp4.jpg";

export type Testimonial = {
  id: number;
  quote: string;
  authorName: string;
  authorTitle: string;
  authorImage: string | StaticImageData;

  rating: number;
};

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    quote:
      "Is be upon sang fond must shew. Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now.",
    authorName: "AR Shakir",
    authorTitle: "CEO GetNextDesign",
    authorImage: pp4,

    rating: 5,
  },
  {
    id: 2,
    quote:
      "This platform transformed our workflow. The features are intuitive and the support is outstanding. Highly recommended for any growing business.",
    authorName: "Jane Doe",
    authorTitle: "Marketing Head, Innovate Inc.",
    authorImage: pp2,

    rating: 5,
  },
  {
    id: 3,
    quote:
      "An essential tool for our team. It has saved us countless hours and improved our overall efficiency significantly. A real game-changer!",
    authorName: "John Smith",
    authorTitle: "Founder, Tech Solutions",
    authorImage: pp3,

    rating: 5,
  },
];
