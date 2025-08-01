import BlogPostCard from "./BlogCard";
import { blogPosts } from "./data";

const BlogSection = () => {
  const featuredPosts = blogPosts.slice(0, 2);
  const simplePosts = blogPosts.slice(2);

  return (
    <section className="w-full bg-white py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        {/*  Header */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Our Latest Blog Posts
            </h2>
          </div>
          <a
            href="#"
            className="flex-shrink-0 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
          >
            See All Blog Posts
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="grid gap-8 md:grid-cols-2 lg:col-span-2">
            {featuredPosts.map((post) => (
              <BlogPostCard key={post.id} post={post} variant="featured" />
            ))}
          </div>

          <div className="flex flex-col gap-6">
            {simplePosts.map((post, index) => (
              <>
                <BlogPostCard key={post.id} post={post} variant="simple" />
                {index < simplePosts.length - 1 && (
                  <hr className="border-slate-200" />
                )}
              </>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
