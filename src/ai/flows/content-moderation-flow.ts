// src/ai/flows/content-moderation-flow.ts
'use server';

/**
 * @fileOverview Content moderation AI agent that flags sensitive content or incorrect knowledge.
 *
 * - moderateContent - A function that moderates content.
 * - ModerateContentInput - The input type for the moderateContent function.
 * - ModerateContentOutput - The return type for the moderateContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModerateContentInputSchema = z.object({
  content: z
    .string()
    .describe('The content to be moderated, which could be text, teaching methods, or knowledge shared by users.'),
});
export type ModerateContentInput = z.infer<typeof ModerateContentInputSchema>;

const ModerateContentOutputSchema = z.object({
  isSensitive: z
    .boolean()
    .describe('Whether the content is flagged as sensitive.'),
  isIncorrect: z
    .boolean()
    .describe('Whether the content is flagged as potentially incorrect knowledge.'),
  sensitiveReason: z
    .string()
    .optional()
    .describe('The reason why the content is flagged as sensitive.'),
  incorrectReason: z
    .string()
    .optional()
    .describe('The reason why the content is flagged as potentially incorrect.'),
});
export type ModerateContentOutput = z.infer<typeof ModerateContentOutputSchema>;

export async function moderateContent(input: ModerateContentInput): Promise<ModerateContentOutput> {
  return moderateContentFlow(input);
}

const moderateContentPrompt = ai.definePrompt({
  name: 'moderateContentPrompt',
  input: {schema: ModerateContentInputSchema},
  output: {schema: ModerateContentOutputSchema},
  prompt: `You are an AI content moderation tool designed to analyze user-generated content and flag sensitive content or incorrect knowledge.

  Analyze the following content and determine if it is sensitive, contains incorrect knowledge, or both. Provide reasons for your assessment.

  Content: {{{content}}}

  Your output should be structured as follows:
  - isSensitive: true if the content is sensitive, false otherwise.
  - isIncorrect: true if the content contains incorrect knowledge, false otherwise.
  - sensitiveReason: A brief explanation of why the content is considered sensitive. Only include if isSensitive is true.
  - incorrectReason: A brief explanation of why the content is considered incorrect. Only include if isIncorrect is true.
  `,
});

const moderateContentFlow = ai.defineFlow(
  {
    name: 'moderateContentFlow',
    inputSchema: ModerateContentInputSchema,
    outputSchema: ModerateContentOutputSchema,
  },
  async input => {
    const {output} = await moderateContentPrompt(input);
    return output!;
  }
);
