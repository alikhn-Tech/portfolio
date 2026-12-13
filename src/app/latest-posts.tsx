import Link from "next/link";
import { Typography } from "@/components/ui";
import { formatPostDate, type PostSummary } from "@/lib/blog";

/**
 * Plain links from the homepage to the newest articles. The homepage is the
 * only page Google has indexed so far, so linking posts from it is the most
 * direct way for crawlers to discover them. Renders nothing without posts.
 */
export default function LatestPosts({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section
      data-reveal
      id="latest-posts"
      aria-labelledby="latest-posts-heading"
      className="scroll-mt-24 px-8 py-24"
    >
      <div className="container mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <Typography
            id="latest-posts-heading"
            variant="h2"
            color="blue-gray"
            className="mb-4"
          >
            Latest from the Blog
          </Typography>
          <Typography
            variant="lead"
            className="mx-auto w-full !text-gray-500 lg:w-8/12"
          >
            Notes on web development, AI automation and digital marketing.
          </Typography>
        </div>

        <ul className="flex flex-col">
          {posts.map((post) => (
            <li key={post._id} className="border-t border-gray-200 py-6">
              <time
                dateTime={post.publishedAt}
                className="text-xs font-medium uppercase tracking-wide text-gray-500"
              >
                {formatPostDate(post.publishedAt)}
              </time>
              <Typography as="h3" variant="h5" color="blue-gray" className="mt-1">
                <Link
                  href={`/blog/${post.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {post.title}
                </Link>
              </Typography>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-gray-200 pt-8 text-center">
          <Link
            href="/blog"
            className="text-sm font-medium text-gray-900 underline underline-offset-4"
          >
            See all posts
          </Link>
        </div>
      </div>
    </section>
  );
}
