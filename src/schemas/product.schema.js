
import { z } from "zod";

export const productCreateSchema = z.object({
  name: z.string().min(1, "name es requerido").max(120),
  price: z.number().nonnegative("price debe ser >= 0"),
  category: z.string().min(1).max(60).optional(),
  inStock: z.boolean().optional(),
  description: z.string().max(1000).optional(),
});

export const productUpdateSchema = productCreateSchema.partial();
