import { z } from "zod";

export const createNoteSchema = z.object({
  patientId: z.string().uuid(),
  text: z.string().min(1).optional(),
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
