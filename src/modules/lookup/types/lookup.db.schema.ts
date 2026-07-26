import z from "zod";

const getCategoriesDBInputSchema = z.object({
    slug: z.string().optional()
})
export type GetCategoriesDBInput = z.infer<typeof getCategoriesDBInputSchema>