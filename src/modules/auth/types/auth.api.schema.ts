import z from "zod";

export const sendOtpInputSchema = z.object({
  phoneNumber: z.string(),
  userId: z.uuid().optional(),
});
export type SendOtpInput = z.infer<typeof sendOtpInputSchema>;