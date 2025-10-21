
export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string; // Markdown content
  author: string;
  publicationDate: string; // ISO 8601 format
  metaDescription: string;
  featuredImage: string;
  tags: string[];
}
