import { z } from "zod";

export const createPatientSchema = z.object({
  name: z.string().min(3),
  dob: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: "Invalid date format",
  }),
  externalId: z.string().min(3),
});

export type CreatePatientInput = z.infer<typeof createPatientSchema>;
