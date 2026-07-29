import z, { email } from "zod";

const findUserDBInputSchema = z.object({
  phoneNumber: z.string(),
  userId: z.uuid().optional(),
});
export type FindUserDBInput = z.infer<typeof findUserDBInputSchema>;

const createUserDBInputSchema = z.object({
  name: z.string(),
  phoneNumber: z.string(),
  email: z.string()
})
export type CreateUserDBInput = z.infer<typeof createUserDBInputSchema>