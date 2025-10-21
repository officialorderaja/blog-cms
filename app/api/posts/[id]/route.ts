import { NextResponse } from 'next/server';
import { updatePost, deletePost, getPosts } from '@/lib/posts';
import type { Post } from '@/types';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const postData: Post = await request.json();
    if (id !== postData.id) {
       return NextResponse.json({ error: 'ID mismatch' }, { status: 400 });
    }
    const updated = await updatePost(id, postData);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update post' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    await deletePost(id);
    return NextResponse.json({ message: 'Post deleted successfully' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete post' }, { status: 500 });
  }
}
