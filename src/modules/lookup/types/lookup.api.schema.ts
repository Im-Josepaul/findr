import z from "zod";

const getCategoriesInputSchema = z.object({
    slug: z.string().optional()
})
export type GetCategoriesInput = z.infer<typeof getCategoriesInputSchema>