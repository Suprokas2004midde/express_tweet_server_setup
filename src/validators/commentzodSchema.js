import { z } from 'zod';

export const commentZodSchema = z.object({ //creates a schema object
    content: z.string().min(1).max(50), 
})