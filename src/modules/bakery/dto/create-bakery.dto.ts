import { z } from "zod";

export const createBakerySchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  description: z.string().min(1, "Description is required"),
  location: z.string().min(1, "Location is required").max(255),
});

export type CreateBakeryDTO = z.infer<typeof createBakerySchema>;
