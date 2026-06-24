import { z } from 'zod';

export const AnswerSchema = z.object({
  answer: z.string(),
  confidence: z.enum(['HIGH', 'MEDIUM', 'LOW']),
  sources: z.array(
    z.object({
      file: z.string(),
      page: z.number().nullable(),
    }),
  ),
});

export type AnswerResult = z.infer<typeof AnswerSchema>;
