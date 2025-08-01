export type BlogPost = {
  id: number;
  imageUrl: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  href: string;
};

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    imageUrl: "/blog/blog1.png",
    date: "08-11-2021",
    category: "Category",
    title: "Believing neglected so so allowance existence departure.",
    excerpt:
      "Blessing welcomed ladyship she met humoured sir breeding her. Six curiosity day assurance bed necessary.",
    href: "#",
  },
  {
    id: 2,
    imageUrl: "/blog/blog2.png",
    date: "08-11-2021",
    category: "Category",
    title:
      "In design active temper be uneasy. Thirty for remove plenty regard you.",
    excerpt:
      "Yet preference connection unpleasant yet melancholy but end appearance. And excellence partiality estimating terminated day everything.",
    href: "#",
  },

  {
    id: 3,
    imageUrl: "/blog/blog3.png",
    date: "08-11-2021",
    category: "Category",
    title: "Partiality on or continuing in particular principles",
    excerpt: "",
    href: "#",
  },
  {
    id: 4,
    imageUrl: "/blog/blog4.png",
    date: "08-11-2021",
    category: "Category",
    title: "Do believing oh disposing to supported allowance we.",
    excerpt: "",
    href: "#",
  },
  {
    id: 5,
    imageUrl: "/blog/blog5.png",
    date: "08-11-2021",
    category: "Category",
    title: "Village did removed enjoyed explain nor ham saw.",
    excerpt: "",
    href: "#",
  },
  {
    id: 6,
    imageUrl: "/blog/blog6.png",
    date: "08-11-2021",
    category: "Category",
    title: "Securing as informed declared or margaret",
    excerpt: "",
    href: "#",
  },
];
