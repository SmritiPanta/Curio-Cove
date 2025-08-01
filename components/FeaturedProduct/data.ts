import { StaticImageData } from "next/image";

import img1 from "@/assets/img1.jpg";
import img2 from "@/assets/img2.jpg";
import img3 from "@/assets/img3.png";
import img4 from "@/assets/img4.jpg";
import img5 from "@/assets/img5.jpg";
import img6 from "@/assets/img6.jpg";
export interface Product {
  id: string;
  name: string;
  price: string;
  image: string | StaticImageData;
  description: string;
  size?: string;
}

export const products: Product[] = [
  {
    id: "wooden-drawer-box",
    name: "Wooden Hand Painted 4 Drawer Box",
    price: "₹1,500.00",
    image: img1,
    description:
      "A beautifully handcrafted wooden box featuring four colorful, hand-painted drawers. Perfect for storing jewelry, trinkets, or as a decorative piece on your dresser. Each design is unique and reflects traditional artistry.",
    size: '8" * 6" * 12 inches',
  },
  {
    id: "peacock-table",
    name: "Wooden Hand Painted Peacock Table",
    price: "₹3,500.00",
    image: img2,
    description:
      "This stunning side table is carved from solid wood in the shape of a majestic peacock. The intricate hand-painted details bring the piece to life, making it a vibrant and functional work of art for any room.",
    size: '8" * 6" * 12 inches',
  },
  {
    id: "elephant-box",
    name: "Wooden Handpainted Elephant Box",
    price: "₹1,100.00",
    image: img3,
    description:
      "An exquisite wooden box supported by four small elephant carvings. The lid is adorned with a patchwork of traditional patterns. This box is not just for storage; it's a symbol of strength and a beautiful piece of decor.",
    size: '8" * 6" * 12 inches',
  },

  {
    id: "pot",
    name: "Wooden Handpainted Elephant Box",
    price: "₹1,100.00",
    image: img4,
    description:
      "An exquisite wooden box supported by four small elephant carvings. The lid is adorned with a patchwork of traditional patterns. This box is not just for storage; it's a symbol of strength and a beautiful piece of decor.",
    size: '8" * 6" * 12 inches',
  },

  {
    id: "peacock",
    name: "Wooden Handpainted Elephant Box",
    price: "₹1,100.00",
    image: img5,
    description:
      "An exquisite wooden box supported by four small elephant carvings. The lid is adorned with a patchwork of traditional patterns. This box is not just for storage; it's a symbol of strength and a beautiful piece of decor.",
    size: '8" * 6" * 12 inches',
  },

  {
    id: "bangles",
    name: "Wooden Handpainted Elephant Box",
    price: "₹1,100.00",
    image: img6,
    description:
      "An exquisite wooden box supported by four small elephant carvings. The lid is adorned with a patchwork of traditional patterns. This box is not just for storage; it's a symbol of strength and a beautiful piece of decor.",
    size: '8" * 6" * 12 inches',
  },
];
