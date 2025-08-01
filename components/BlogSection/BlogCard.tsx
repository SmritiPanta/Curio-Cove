import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "./data";

type BlogPostCardProps = {
  post: BlogPost;
  variant: "featured" | "simple";
};

const BlogPostCard = ({ post, variant }: BlogPostCardProps) => {
  const { href, imageUrl, title, date, category, excerpt } = post;

  //  SIMPLE VARIANT
  if (variant === "simple") {
    return (
      <Link href={href} className="group flex items-center gap-4">
        <div className="flex-shrink-0">
          <Image
            src={imageUrl}
            alt={title}
            width={80}
            height={80}
            className="rounded-lg object-cover"
          />
        </div>
        <div>
          <p className="text-xs text-[#357D8A] gap-8 ">
            {date}
            <span className="ml-4 font-semibold text-[#357D8A]">
              {category}
            </span>
          </p>
          <h4 className="mt-1 font-semibold text-slate-800 group-hover:text-teal-700 max-w-[278px]">
            {title}
          </h4>
        </div>
      </Link>
    );
  }

  //  FEATURED VARIANT
  return (
    <Link href={href} className="group flex flex-col">
      <div className="relative overflow-hidden rounded-2xl">
        <Image
          src={imageUrl}
          alt={title}
          width={400}
          height={250}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-4">
        <p className="text-sm text-[#357D8A]">
          {date}{" "}
          <span className="font-semibold ml-4  text-[#357D8A]">{category}</span>
        </p>
        <h3 className="mt-2 text-xl font-bold text-slate-900 group-hover:text-teal-700">
          {title}
        </h3>
        <p className="mt-2 text-base text-slate-600 ">{excerpt}</p>
      </div>
    </Link>
  );
};

export default BlogPostCard;
