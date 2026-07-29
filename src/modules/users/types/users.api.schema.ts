import z from "zod";

export const createUserInputSchema = z.object({
    name: z.string(),
    phoneNumber: z.string(),
    email: z.email()
})
export type CreateUserInput = z.infer<typeof createUserInputSchema>