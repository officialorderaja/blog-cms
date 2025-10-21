import { getPosts, getPostBySlug } from '@/lib/posts';
import type { Post } from '@/types';
import { notFound } from 'next/navigation';
import { marked } from 'marked';
import Link from 'next/link';
import type { Metadata, ResolvingMetadata } from 'next'

type Props = {
  params: { slug: string }
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }
  
  const siteUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000';

  return {
    title: post.title,
    description: post.metaDescription,
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      url: `${siteUrl}/post/${post.slug}`,
      siteName: 'QuantumLeap SEO Blog',
      images: [
        {
          url: post.featuredImage,
          width: 1200,
          height: 630,
        },
      ],
      locale: 'en_US',
      type: 'article',
      publishedTime: post.publicationDate,
      authors: [post.author],
    },
    twitter: {
        card: 'summary_large_image',
        title: post.title,
        description: post.metaDescription,
        images: [post.featuredImage],
    },
    alternates: {
      canonical: `${siteUrl}/post/${post.slug}`,
    },
    other: {
      'application/ld+json': JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": `${siteUrl}/post/${post.slug}`
        },
        "headline": post.title,
        "description": post.metaDescription,
        "image": post.featuredImage,
        "author": {
          "@type": "Person",
          "name": post.author
        },
        "publisher": {
          "@type": "Organization",
          "name": "QuantumLeap Blog",
          "logo": {
            "@type": "ImageObject",
            "url": `${siteUrl}/logo.png`
          }
        },
        "datePublished": post.publicationDate,
        "dateModified": post.publicationDate
      }),
    }
  }
}


export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

const PostPage = async ({ params }: { params: { slug: string } }) => {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  // Fix: Await marked.parse since it returns a promise.
  const rawMarkup = await marked.parse(post.content);

  return (
    <article className="max-w-4xl mx-auto bg-white p-4 sm:p-8 rounded-lg shadow-lg">
      <header>
        <div className="mb-4">
          <Link href="/" className="text-blue-600 hover:underline">&larr; Back to all posts</Link>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">{post.title}</h1>
        <div className="flex items-center text-gray-500 text-base">
          <p>By {post.author}</p>
          <span className="mx-2">&bull;</span>
          <time dateTime={post.publicationDate}>
            {new Date(post.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </time>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map(tag => (
            <span key={tag} className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">{tag}</span>
          ))}
        </div>
      </header>
      
      <img src={post.featuredImage} alt={post.title} className="my-8 rounded-lg w-full object-cover shadow-md" style={{ aspectRatio: '16/9' }} />
      
      <div 
        className="prose prose-lg max-w-none prose-indigo"
        dangerouslySetInnerHTML={{ __html: rawMarkup }} 
      />
    </article>
  );
};

export default PostPage;