import { z } from 'zod';

export const jobSchema = z.object({
  company: z.string().min(2, 'Company name must be at least 2 characters'),
  position: z.string().min(2, 'Position must be at least 2 characters'),
  
  jobUrl: z.string().optional(),
  salary: z.string().optional(),
  location: z.string().optional(),
  notes:z.string().optional(),
  tags: z.string().optional(),
  description: z.string().optional(),
});

// Infer the TypeScript type automatically
export type JobInput = z.infer<typeof jobSchema>;