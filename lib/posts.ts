import fs from 'fs/promises';
import path from 'path';
import type { Post } from '@/types';
import { cwd } from 'process';

// Fix: Import `cwd` from `process` to avoid type errors with the global `process` object.
const postsFilePath = path.join(cwd(), 'data', 'posts.json');

const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

async function readPostsFile(): Promise<Post[]> {
  try {
    const data = await fs.readFile(postsFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If the file doesn't exist, return an empty array
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

async function writePostsFile(posts: Post[]): Promise<void> {
  const data = JSON.stringify(posts, null, 2);
  await fs.writeFile(postsFilePath, data, 'utf-8');
}

export async function getPosts(): Promise<Post[]> {
  const posts = await readPostsFile();
  // Sort by publication date, newest first
  return posts.sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime());
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const posts = await getPosts();
  return posts.find(p => p.slug === slug);
}

export async function addPost(postData: Omit<Post, 'id' | 'slug' | 'publicationDate'>): Promise<Post> {
  const posts = await readPostsFile();
  const newPost: Post = {
    ...postData,
    id: `${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
    slug: slugify(postData.title),
    publicationDate: new Date().toISOString(),
  };
  const newPosts = [newPost, ...posts];
  await writePostsFile(newPosts);
  return newPost;
}

export async function updatePost(id: string, updatedPostData: Post): Promise<Post> {
  let posts = await readPostsFile();
  const postIndex = posts.findIndex(p => p.id === id);
  if (postIndex === -1) {
    throw new Error('Post not found');
  }
  const updatedPost = {
    ...updatedPostData,
    slug: slugify(updatedPostData.title)
  };
  posts[postIndex] = updatedPost;
  await writePostsFile(posts);
  return updatedPost;
}

export async function deletePost(id: string): Promise<void> {
  let posts = await readPostsFile();
  const newPosts = posts.filter(p => p.id !== id);
  if (posts.length === newPosts.length) {
    throw new Error('Post not found');
  }
  await writePostsFile(newPosts);
}