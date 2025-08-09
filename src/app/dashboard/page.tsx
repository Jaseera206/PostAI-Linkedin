'use client';

import { useEffect, useState } from 'react';
import type { Post } from '@/lib/types';
import { PostGenerator } from '@/components/post-generator';
import { PostHistory } from '@/components/post-history';
import { Separator } from '@/components/ui/separator';

export default function DashboardPage() {
  const [history, setHistory] = useState<Post[]>([]);
  const [_, setNow] = useState(0); // Used to force re-render for time ago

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

  // refresh time ago every 30 seconds
  useEffect(() => {
    setNow(Date.now());
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2">
        <PostGenerator onSave={handleSavePost} />
      </div>
      <div className="lg:col-span-1">
        <PostHistory posts={history} onDelete={handleDeletePost} />
      </div>
    </div>
  );
}
