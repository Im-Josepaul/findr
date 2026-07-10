import z from "zod";

const findUserDBInputSchema = z.object({
  phoneNumber: z.string(),
  userId: z.uuid().optional(),
});
export type FindUserDBInput = z.infer<typeof findUserDBInputSchema>;