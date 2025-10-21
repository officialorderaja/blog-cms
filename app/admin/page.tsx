'use client';

import React, { useState, useEffect, FormEvent } from 'react';
import useSWR, { mutate } from 'swr';
import type { Post } from '@/types';

const fetcher = (url: string) => fetch(url).then(res => res.json());

const AdminPage: React.FC = () => {
  const { data: posts, error } = useSWR<Post[]>('/api/posts', fetcher);
  
  const [isEditing, setIsEditing] = useState<Post | null>(null);
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [tags, setTags] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isEditing) {
      setTitle(isEditing.title);
      setContent(isEditing.content);
      setAuthor(isEditing.author);
      setMetaDescription(isEditing.metaDescription);
      setFeaturedImage(isEditing.featuredImage);
      setTags(isEditing.tags.join(', '));
    } else {
      resetForm();
    }
  }, [isEditing]);

  const resetForm = () => {
    setTitle('');
    setContent('');
    setAuthor('');
    setMetaDescription('');
    setFeaturedImage('');
    setTags('');
    setIsEditing(null);
  };
  
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const postData = {
      title,
      content,
      author,
      metaDescription,
      featuredImage: featuredImage || `https://picsum.photos/seed/${title.replace(/\s+/g, '-')}/1200/630`,
      tags: tags.split(',').map(tag => tag.trim()).filter(Boolean)
    };
    
    try {
      if (isEditing) {
        await fetch(`/api/posts/${isEditing.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...isEditing, ...postData }),
        });
      } else {
        await fetch('/api/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(postData),
        });
      }
      mutate('/api/posts'); // Revalidate the posts list
      resetForm();
    } catch (error) {
      console.error('Failed to submit post:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const deletePost = async (id: string) => {
    if(window.confirm('Are you sure you want to delete this post?')) {
        try {
            await fetch(`/api/posts/${id}`, { method: 'DELETE' });
            mutate('/api/posts');
        } catch (error) {
            console.error('Failed to delete post:', error);
            alert('An error occurred. Please try again.');
        }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
          <h2 className="text-2xl font-bold mb-4">{isEditing ? 'Edit Post' : 'Create New Post'}</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
              <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
            </div>
            <div>
              <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content (Markdown)</label>
              <textarea id="content" value={content} onChange={e => setContent(e.target.value)} required rows={10} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
            </div>
             <div>
              <label htmlFor="author" className="block text-sm font-medium text-gray-700">Author</label>
              <input type="text" id="author" value={author} onChange={e => setAuthor(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
            </div>
             <div>
              <label htmlFor="metaDescription" className="block text-sm font-medium text-gray-700">Meta Description</label>
              <input type="text" id="metaDescription" value={metaDescription} onChange={e => setMetaDescription(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
            </div>
            <div>
              <label htmlFor="featuredImage" className="block text-sm font-medium text-gray-700">Featured Image URL</label>
              <input type="url" id="featuredImage" value={featuredImage} onChange={e => setFeaturedImage(e.target.value)} placeholder="https://picsum.photos/..." className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
            </div>
            <div>
              <label htmlFor="tags" className="block text-sm font-medium text-gray-700">Tags (comma-separated)</label>
              <input type="text" id="tags" value={tags} onChange={e => setTags(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
            </div>
            <div className="flex items-center justify-between">
                <button type="submit" disabled={isSubmitting} className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300">
                    {isSubmitting ? 'Saving...' : isEditing ? 'Update Post' : 'Publish Post'}
                </button>
                {isEditing && (
                    <button type="button" onClick={resetForm} className="text-sm font-medium text-gray-600 hover:text-gray-900">Cancel Edit</button>
                )}
            </div>
          </form>
        </div>
      </div>

      <div className="lg:col-span-2">
        <h2 className="text-2xl font-bold mb-4">Existing Posts</h2>
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {error && <div className="p-4 text-red-600">Failed to load posts.</div>}
          {!posts && !error && <div className="p-4">Loading...</div>}
          {posts && (
            <ul className="divide-y divide-gray-200">
              {posts.map(post => (
                <li key={post.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                  <div>
                    <p className="font-semibold text-gray-800">{post.title}</p>
                    <p className="text-sm text-gray-500">By {post.author} on {new Date(post.publicationDate).toLocaleDateString()}</p>
                  </div>
                  <div className="space-x-2">
                    <button onClick={() => setIsEditing(post)} className="px-3 py-1 text-sm font-medium text-white bg-yellow-500 rounded-md hover:bg-yellow-600">Edit</button>
                    <button onClick={() => deletePost(post.id)} className="px-3 py-1 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700">Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
