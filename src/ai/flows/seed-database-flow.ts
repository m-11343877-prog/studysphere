'use server';
/**
 * @fileOverview A flow to seed the Firestore database with initial data.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { collection, writeBatch, getDocs, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { initialPosts, initialDiscussions } from '@/lib/dummy-data';

const SeedInputSchema = z.object({
  confirm: z.boolean().describe('Must be true to proceed with seeding.'),
});

const SeedOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  postsAdded: z.number(),
  discussionsAdded: z.number(),
});

export async function seedDatabase(input: z.infer<typeof SeedInputSchema>): Promise<z.infer<typeof SeedOutputSchema>> {
  return seedDatabaseFlow(input);
}

const seedDatabaseFlow = ai.defineFlow(
  {
    name: 'seedDatabaseFlow',
    inputSchema: SeedInputSchema,
    outputSchema: SeedOutputSchema,
  },
  async ({ confirm }) => {
    if (!confirm) {
      return {
        success: false,
        message: 'Seeding not confirmed. Aborting.',
        postsAdded: 0,
        discussionsAdded: 0,
      };
    }

    try {
      const postsCollection = collection(db, 'posts');
      const discussionsCollection = collection(db, 'discussions');

      // Check if collections are empty before seeding
      const postsSnapshot = await getDocs(postsCollection);
      const discussionsSnapshot = await getDocs(discussionsCollection);

      if (!postsSnapshot.empty || !discussionsSnapshot.empty) {
        return {
          success: false,
          message: 'Database is not empty. Aborting seed process.',
          postsAdded: 0,
          discussionsAdded: 0,
        };
      }

      const batch = writeBatch(db);
      let postsAdded = 0;
      let discussionsAdded = 0;

      // Add initial posts
      initialPosts.forEach((post) => {
        const docRef = doc(postsCollection);
        batch.set(docRef, post);
        postsAdded++;
      });

      // Add initial discussions
      initialDiscussions.forEach((discussion) => {
        const docRef = doc(discussionsCollection);
        batch.set(docRef, discussion);
        discussionsAdded++;
      });
      
      await batch.commit();

      return {
        success: true,
        message: 'Database seeded successfully with initial data.',
        postsAdded,
        discussionsAdded,
      };
    } catch (error: any) {
        console.error("Database seeding failed:", error);
      return {
        success: false,
        message: `Database seeding failed: ${error.message}`,
        postsAdded: 0,
        discussionsAdded: 0,
      };
    }
  }
);
