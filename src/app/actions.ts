// src/app/actions.ts
'use server';

import { z } from 'zod';
import { createPost, getUser } from '@/lib/firestore-service';
import type { User } from '@/lib/types';
import { redirect } from 'next/navigation';

const postSchema = z.object({
  title: z.string(),
  subject: z.string(),
  gradeLevel: z.string(),
  type: z.enum(["method", "knowledge"]),
  content: z.string(),
  authorId: z.string(),
});

export async function submitPost(values: z.infer<typeof postSchema>) {
  const author = await getUser(values.authorId);

  if (!author) {
    return { success: false, message: 'User not found.' };
  }

  const newPostData = {
    title: values.title,
    content: values.content,
    subject: values.subject,
    gradeLevel: values.gradeLevel,
    type: values.type,
    authorId: author.id,
    author: author,
    imageUrl: `https://picsum.photos/seed/new-${Date.now()}/600/400`,
    imageHint: `${values.subject} ${values.type}`.toLowerCase(),
  };

  const newPostId = await createPost(newPostData);
  
  redirect(`/posts/${newPostId}`);
}
