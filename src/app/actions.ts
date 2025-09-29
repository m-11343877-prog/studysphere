// src/app/actions.ts
'use server';

import { z } from 'zod';
import { Post, User } from '@/lib/types';
import { dummyPosts, dummyUsers } from '@/lib/dummy-data';
import { redirect } from 'next/navigation';

// This is a simplified way to get a "session" on the server.
// In a real app, you'd use a more robust session management solution
// or verify the user's token. For this prototype, we'll find the user by a passed ID.
async function getCurrentUser(userId: string): Promise<User | null> {
    const user = dummyUsers.find(u => u.id === userId);
    return user || null;
}


const postSchema = z.object({
  title: z.string(),
  subject: z.string(),
  gradeLevel: z.string(),
  type: z.enum(["method", "knowledge"]),
  content: z.string(),
  authorId: z.string(), // We'll pass the author's ID from the form
});

export async function submitPost(values: z.infer<typeof postSchema>) {
  const author = await getCurrentUser(values.authorId);

  if (!author) {
    return { success: false, message: 'User not found.' };
  }

  const newPost: Post = {
    id: `post-${Date.now()}`,
    title: values.title,
    author,
    createdAt: 'Just now',
    content: values.content,
    subject: values.subject,
    gradeLevel: values.gradeLevel,
    type: values.type,
    comments: [],
    likesCount: 0,
    imageUrl: `https://picsum.photos/seed/new-${Date.now()}/600/400`,
    imageHint: `${values.subject} ${values.type}`.toLowerCase(),
  };

  // Add the new post to the start of the array
  dummyPosts.unshift(newPost);
  
  // In a real application you would revalidate the path
  // to ensure fresh data is shown after a cache.
  // e.g. revalidatePath('/');
  
  redirect('/');
}
