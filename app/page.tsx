import PostCard from "@/components/PostCard";
import { getPosts } from "@/lib/posts";
import type { Post } from "@/types";

// Force SSR for this page
export const dynamic = 'force-dynamic';

async function HomePage() {
  const posts: Post[] = await getPosts();

  return (
    <div className="space-y-12">
      <header className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          The QuantumLeap Blog
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
          Insights on web development, performance, and cutting-edge technologies.
        </p>
      </header>

      {posts.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold text-gray-700">No posts yet!</h2>
          <p className="mt-2 text-gray-500">Head over to the CMS Panel to create your first post.</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;
