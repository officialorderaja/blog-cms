import React from 'react';
import Link from 'next/link';
import { marked } from 'marked';
import type { Post } from '../types';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const createSnippet = (markdown: string) => {
    const html = marked.parse(markdown);
    // Remove HTML tags to get plain text
    const textContent = (html as string).replace(/<[^>]*>/g, ' ');
    return textContent.substring(0, 150) + (textContent.length > 150 ? '...' : '');
  };

  const snippet = createSnippet(post.content);

  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Link href={`/post/${post.slug}`} className="block">
        <img className="h-48 w-full object-cover" src={post.featuredImage} alt={`Featured image for ${post.title}`} />
      </Link>
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <time dateTime={post.publicationDate}>
            {new Date(post.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </time>
          <span className="mx-2">&bull;</span>
          <span>By {post.author}</span>
        </div>
        <Link href={`/post/${post.slug}`} className="block">
          <h2 className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">{post.title}</h2>
        </Link>
        <p className="mt-2 text-gray-600">{snippet}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map(tag => (
            <span key={tag} className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default PostCard;
