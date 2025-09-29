// src/app/actions.ts
'use server';

import { z } from 'zod';
import { dummyUsers, addNewPost, dummyPosts } from '@/lib/dummy-data';
import { Post, User } from '@/lib/types';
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
    id: `p${dummyPosts.length + 1}`, // Simplistic ID generation
    title: values.title,
    content: values.content,
    subject: values.subject,
    gradeLevel: values.gradeLevel,
    type: values.type,
    authorId: author.id,
    author: author, // The author object is a snapshot of the user at the time of posting
    createdAt: new Date().toISOString(),
    imageUrl: `https://picsum.photos/seed/new-${Date.now()}/600/400`,
    imageHint: `${values.subject} ${values.type}`.toLowerCase(),
    likesCount: 0,
    comments: [],
  };

  addNewPost(newPost);
  
  // In a real application you would revalidate the path
  // to ensure fresh data is shown after a cache.
  // e.g. revalidatePath('/');
  
  redirect('/');
}
