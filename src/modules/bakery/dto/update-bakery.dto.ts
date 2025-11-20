import { z } from "zod";

export const updateBakeryDTO = z.object({
  name: z.string().min(1, "Name is required").max(255),
  description: z.string().min(1, "Description is required"),
  location: z.string().min(1, "Location is required").max(255),
  openingTime: z.string().optional(),
  closingTime: z.string().optional(),
});

export type UpdateBakeryDTO = z.infer<typeof updateBakeryDTO>;
