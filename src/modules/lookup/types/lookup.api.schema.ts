import z from 'zod';

export const getCategoriesInputSchema = z.object({
  slug: z.string().optional(),
});
export type GetCategoriesInput = z.infer<typeof getCategoriesInputSchema>;

export const getListingsInputSchema = z.object({
  categoryId: z.number().int().optional(),
});
export type GetListingsInput = z.infer<typeof getListingsInputSchema>;
