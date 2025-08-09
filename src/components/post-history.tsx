'use client';

import type { Post } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Button } from './ui/button';
import { Clock, Copy, MoreVertical, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';

function PostCard({ post, onDelete }: { post: Post, onDelete: (id: string) => void }) {
  const { toast } = useToast();
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    // Calculate time on client to avoid hydration mismatch
    setTimeAgo(formatDistanceToNow(new Date(post.createdAt), { addSuffix: true }));
  }, [post.createdAt]);

  const handleCopy = () => {
    let textToCopy = post.caption;
    if (post.hashtags.length > 0) {
      textToCopy += '\n\n' + post.hashtags.map(h => `#${h}`).join(' ');
    }
    navigator.clipboard.writeText(textToCopy);
    toast({ title: 'Copied to clipboard!' });
  };
  
  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span suppressHydrationWarning>{timeAgo || '...'}</span>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleCopy}>
                <Copy className="mr-2 h-4 w-4" />
                Copy Text
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(post.id)} className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        {post.imageUrl && (
          <div className="relative aspect-video w-full overflow-hidden rounded-md">
            <Image src={post.imageUrl} alt="Post image" layout="fill" objectFit="cover" data-ai-hint="post image"/>
          </div>
        )}
        {post.videoUrl && (
            <div className="relative aspect-video w-full overflow-hidden rounded-md mt-2">
                <video src={post.videoUrl} controls className="w-full h-full object-contain" />
            </div>
        )}
        <p className="text-sm line-clamp-4">{post.caption}</p>
      </CardContent>
      <CardFooter>
        <div className="flex flex-wrap gap-1">
          {post.hashtags.slice(0, 3).map((tag, i) => <Badge key={i} variant="outline">#{tag}</Badge>)}
        </div>
      </CardFooter>
    </Card>
  );
}

export function PostHistory({ posts, onDelete }: { posts: Post[], onDelete: (id: string) => void }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // Render a placeholder or loading state on the server
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Post History</CardTitle>
                <CardDescription>Review and manage your previously generated posts.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="text-center py-10 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground">Loading post history...</p>
                </div>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Post History</CardTitle>
        <CardDescription>Review and manage your previously generated posts.</CardDescription>
      </CardHeader>
      <CardContent>
        {posts.length > 0 ? (
          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} onDelete={onDelete} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">You haven't saved any posts yet.</p>
            <p className="text-sm text-muted-foreground">Your saved posts will appear here.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
