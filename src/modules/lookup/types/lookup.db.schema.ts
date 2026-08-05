import z from "zod";

const getCategoriesDBInputSchema = z.object({
    slug: z.string().optional()
})
export type GetCategoriesDBInput = z.infer<typeof getCategoriesDBInputSchema>

const getListingsDBInputSchema = z.object({
    categoryId: z.number().int().optional()
})
export type GetListingsDBInput = z.infer<typeof getListingsDBInputSchema>