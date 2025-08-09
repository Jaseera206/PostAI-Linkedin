'use server';

import {
  generateLinkedinCaption,
  GenerateLinkedinCaptionOutput,
} from '@/ai/flows/generate-linkedin-caption';
import {
  suggestLinkedinHashtags,
  SuggestLinkedinHashtagsOutput,
} from '@/ai/flows/suggest-linkedin-hashtags';
import { z } from 'zod';

const captionSchema = z.object({
  prompt: z.string().min(10, { message: 'Prompt must be at least 10 characters long.' }),
});

const hashtagsSchema = z.object({
  content: z.string().min(10, { message: 'Content must be at least 10 characters long.' }),
});

export async function handleGenerateCaption(
  prevState: any,
  formData: FormData
): Promise<{ caption: string; error?: string }> {
  const validatedFields = captionSchema.safeParse({
    prompt: formData.get('prompt'),
  });

  if (!validatedFields.success) {
    return {
      caption: '',
      error: validatedFields.error.flatten().fieldErrors.prompt?.[0]
    };
  }

  try {
    const { caption } = await generateLinkedinCaption({ prompt: validatedFields.data.prompt });
    return { caption, error: '' };
  } catch (e) {
    return { caption: '', error: 'Failed to generate caption. Please try again.' };
  }
}

export async function handleGenerateHashtags(
  prevState: any,
  formData: FormData
): Promise<{ hashtags: string[]; error?: string }> {
  const validatedFields = hashtagsSchema.safeParse({
    content: formData.get('content'),
  });
  
  if (!validatedFields.success) {
    return {
      hashtags: [],
      error: validatedFields.error.flatten().fieldErrors.content?.[0]
    };
  }

  try {
    const { hashtags } = await suggestLinkedinHashtags({ postContent: validatedFields.data.content });
    return { hashtags, error: '' };
  } catch (e) {
    return { hashtags: [], error: 'Failed to generate hashtags. Please try again.' };
  }
}
