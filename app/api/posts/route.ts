import { NextResponse } from 'next/server';
import { getPosts, addPost } from '@/lib/posts';
import type { Post } from '@/types';

export async function GET() {
  try {
    const posts = await getPosts();
    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const postData: Omit<Post, 'id' | 'slug' | 'publicationDate'> = await request.json();
    const newPost = await addPost(postData);
    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}
