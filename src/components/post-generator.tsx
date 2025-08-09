'use client';

import { useState, useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { handleGenerateCaption, handleGenerateHashtags, handleGenerateImage } from '@/lib/actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Bot, ImageIcon, Loader2, Save, Sparkles, Upload, VideoIcon } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import type { Post } from '@/lib/types';

const initialStateCaption = { caption: '', error: '' };
const initialStateHashtags = { hashtags: [], error: '' };
const initialStateImage = { image: '', error: '' };


function SubmitButton({ children, action, ...props }: { children: React.ReactNode, action: 'caption' | 'hashtags' | 'image' }) {
  const { pending } = useFormStatus();
  
  const icons = {
      caption: <Sparkles className="mr-2 h-4 w-4" />,
      hashtags: <Bot className="mr-2 h-4 w-4" />,
      image: <ImageIcon className="mr-2 h-4 w-4" />,
  }

  return (
    <Button type="submit" disabled={pending} {...props}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : icons[action] }
      {children}
    </Button>
  );
}


export function PostGenerator({ onSave }: { onSave: (post: Omit<Post, 'id' | 'createdAt'>) => void }) {
  const [prompt, setPrompt] = useState('');
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [image, setImage] = useState<string | null>(null);
  const [video, setVideo] = useState<string | null>(null);
  
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);


  const { toast } = useToast();

  const [captionState, captionFormAction] = useActionState(handleGenerateCaption, initialStateCaption);
  const [hashtagsState, hashtagsFormAction] = useActionState(handleGenerateHashtags, initialStateHashtags);
  const [imageState, imageFormAction] = useActionState(handleGenerateImage, initialStateImage);

  useEffect(() => {
    if (captionState.caption) setCaption(captionState.caption);
    if (captionState.error) toast({ variant: 'destructive', title: 'Error generating caption', description: captionState.error });
  }, [captionState, toast]);
  
  useEffect(() => {
    if (hashtagsState.hashtags.length > 0) setHashtags(hashtagsState.hashtags);
    if (hashtagsState.error) toast({ variant: 'destructive', title: 'Error generating hashtags', description: hashtagsState.error });
  }, [hashtagsState, toast]);

  useEffect(() => {
    if (imageState.image) {
        setImage(imageState.image);
        setVideo(null);
    };
    if (imageState.error) toast({ variant: 'destructive', title: 'Error generating image', description: imageState.error });
  }, [imageState, toast]);


  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, fileType: 'image' | 'video') => {
    const file = event.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const dataUrl = e.target?.result as string;
            if (fileType === 'image') {
                setImage(dataUrl);
                setVideo(null); // Ensure only one media type is active
            } else {
                setVideo(dataUrl);
                setImage(null); // Ensure only one media type is active
            }
        };
        reader.readAsDataURL(file);
    }
    // Reset the input value to allow uploading the same file again
    event.target.value = '';
  };

  const handleSaveClick = () => {
    if (!caption) {
      toast({
        variant: 'destructive',
        title: 'Cannot Save Post',
        description: 'Please generate a caption before saving.',
      });
      return;
    }
    onSave({ caption, hashtags, imageUrl: image ?? undefined, videoUrl: video ?? undefined });
    toast({
        title: 'Post Saved!',
        description: 'The post has been added to your history.',
    });
    // Reset fields
    setPrompt('');
    setCaption('');
    setHashtags([]);
    setImage(null);
    setVideo(null);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">LinkedIn Post Generator</CardTitle>
        <CardDescription>Create your next viral LinkedIn post with the power of AI.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-2">
          <Label htmlFor="prompt">Your Topic or Idea</Label>
          <Textarea
            id="prompt"
            placeholder="e.g., 'The future of remote work and its impact on team collaboration...'"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="min-h-[100px]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
           <form action={captionFormAction}>
             <input type="hidden" name="prompt" value={prompt} />
             <SubmitButton action="caption">Generate Caption</SubmitButton>
           </form>
           <form action={hashtagsFormAction}>
             <input type="hidden" name="content" value={caption || prompt} />
             <SubmitButton action="hashtags" variant="secondary">Suggest Hashtags</SubmitButton>
           </form>
        </div>
        
        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-4 font-headline">Post Preview</h3>
          <div className="space-y-4 p-4 rounded-lg border bg-card-foreground/5">
            {caption && <p className="text-sm whitespace-pre-wrap">{caption}</p>}
            
            {hashtags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {hashtags.map((tag, i) => <Badge key={i} variant="secondary">#{tag}</Badge>)}
              </div>
            )}

            {(image || video) && (
              <div className="relative aspect-video w-full overflow-hidden rounded-md mt-2">
                {image && <Image src={image} alt="Generated media" layout="fill" objectFit="cover" data-ai-hint="social media" />}
                {video && <video src={video} controls className="w-full h-full object-contain" />}
              </div>
            )}
            
            { !caption && !image && !video && (
                <div className="text-center py-10 text-muted-foreground">
                    <p>Your generated post will appear here.</p>
                </div>
            )}
          </div>
        </div>
        
        <input type="file" ref={imageInputRef} onChange={(e) => handleFileChange(e, 'image')} accept="image/*" className="hidden" />
        <input type="file" ref={videoInputRef} onChange={(e) => handleFileChange(e, 'video')} accept="video/*" className="hidden" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button variant="outline" onClick={() => imageInputRef.current?.click()}>
                <Upload className="mr-2 h-4 w-4" /> Upload Image
            </Button>
            <Button variant="outline" onClick={() => videoInputRef.current?.click()}>
                <Upload className="mr-2 h-4 w-4" /> Upload Video
            </Button>
            <form action={imageFormAction} className="contents">
                <input type="hidden" name="prompt" value={prompt} />
                <SubmitButton action="image" variant="outline" className="w-full">Generate Image</SubmitButton>
            </form>
            <Button variant="outline" onClick={() => setVideo('placeholder')}>
                <VideoIcon className="mr-2 h-4 w-4" /> Generate Video
            </Button>
        </div>

      </CardContent>
      <CardFooter className="flex justify-end">
        <Button onClick={handleSaveClick} disabled={!caption}>
          <Save className="mr-2 h-4 w-4" /> Save to History
        </Button>
      </CardFooter>
    </Card>
  );
}
