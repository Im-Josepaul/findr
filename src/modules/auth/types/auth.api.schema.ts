import z from "zod";

export const sendOtpInputSchema = z.object({
  phoneNumber: z.string()
});
export type SendOtpInput = z.infer<typeof sendOtpInputSchema>;