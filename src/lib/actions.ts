'use server';

import {
  generateLinkedinCaption,
  GenerateLinkedinCaptionOutput,
} from '@/ai/flows/generate-linkedin-caption';
import {
  suggestLinkedinHashtags,
  SuggestLinkedinHashtagsOutput,
} from '@/ai/flows/suggest-linkedin-hashtags';
import { generateImage } from '@/ai/flows/generate-image';
import { z } from 'zod';

const captionSchema = z.object({
  prompt: z.string().min(10, { message: 'Prompt must be at least 10 characters long.' }),
});

const hashtagsSchema = z.object({
  content: z.string().min(10, { message: 'Content must be at least 10 characters long.' }),
});

const credentialsSchema = z.object({
    accessToken: z.string().min(1, { message: 'Access Token is required.' }),
    orgId: z.string().min(1, { message: 'Organization ID is required.' }),
});

const imageSchema = z.object({
  prompt: z.string().min(5, { message: 'Prompt must be at least 5 characters long.' }),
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
  } catch (e: any) {
    return { caption: '', error: e.message || 'Failed to generate caption. Please try again.' };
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
  } catch (e: any) {
    return { hashtags: [], error: e.message || 'Failed to generate hashtags. Please try again.' };
  }
}


export async function handleSaveCredentials(
    prevState: any,
    formData: FormData
): Promise<{ success: boolean; error?: string; message?: string }> {
    const validatedFields = credentialsSchema.safeParse({
        accessToken: formData.get('accessToken'),
        orgId: formData.get('orgId'),
    });

    if (!validatedFields.success) {
        const fieldErrors = validatedFields.error.flatten().fieldErrors;
        return {
            success: false,
            error: fieldErrors.accessToken?.[0] ?? fieldErrors.orgId?.[0],
        };
    }

    try {
        // In a real application, you would securely encrypt and store these credentials.
        console.log('Saving credentials (for demo purposes):', {
            accessToken: validatedFields.data.accessToken.substring(0, 4) + '...',
            orgId: validatedFields.data.orgId,
        });

        return { success: true, message: 'Credentials saved successfully!' };
    } catch (e: any) {
        return { success: false, error: e.message || 'Failed to save credentials. Please try again.' };
    }
}

export async function handleGenerateImage(
  prevState: any,
  formData: FormData
): Promise<{ image: string; error?: string }> {
  const validatedFields = imageSchema.safeParse({
    prompt: formData.get('prompt'),
  });

  if (!validatedFields.success) {
    return {
      image: '',
      error: validatedFields.error.flatten().fieldErrors.prompt?.[0],
    };
  }

  try {
    const { imageDataUri } = await generateImage({ prompt: validatedFields.data.prompt });
    return { image: imageDataUri, error: '' };
  } catch (e: any) {
    return { image: '', error: e.message || 'Failed to generate image. Please try again.' };
  }
}
