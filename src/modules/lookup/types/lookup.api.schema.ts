import z from "zod";

const getCategoriesInputSchema = z.object({
    slug: z.string().optional()
})
export type GetCategoriesInput = z.infer<typeof getCategoriesInputSchema>

const getListingsInputSchema = z.object({
    categoryId: z.number().int().optional()
})
export type GetListingsInput = z.infer<typeof getListingsInputSchema>