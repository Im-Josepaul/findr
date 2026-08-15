import z from 'zod';

export const getCategoriesDBInputSchema = z.object({
  slug: z.string().optional(),
});
export type GetCategoriesDBInput = z.infer<typeof getCategoriesDBInputSchema>;

export const getListingsDBInputSchema = z.object({
  categoryId: z.number().int().optional(),
});
export type GetListingsDBInput = z.infer<typeof getListingsDBInputSchema>;
