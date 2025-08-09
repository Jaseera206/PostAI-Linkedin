'use client';

import { useEffect, useState } from 'react';
import type { Post } from '@/lib/types';
import { PostGenerator } from '@/components/post-generator';
import { PostHistory } from '@/components/post-history';

export default function DashboardPage() {
  const [history, setHistory] = useState<Post[]>([]);
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleSavePost = (newPostData: Omit<Post, 'id' | 'createdAt'>) => {
    const newPost: Post = {
      ...newPostData,
      id: new Date().toISOString() + Math.random(),
      createdAt: new Date(),
    };
    setHistory(prevHistory => [newPost, ...prevHistory]);
  };
  
  const handleDeletePost = (id: string) => {
    setHistory(prevHistory => prevHistory.filter(post => post.id !== id));
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2">
        <PostGenerator onSave={handleSavePost} />
      </div>
      <div className="lg:col-span-1">
        {isClient ? <PostHistory posts={history} onDelete={handleDeletePost} /> : null}
      </div>
    </div>
  );
}
