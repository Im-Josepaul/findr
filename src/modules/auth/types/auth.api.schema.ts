import z from "zod";

export const sendOtpInputSchema = z.object({
  phoneNumber: z.string(),
  userId: z.uuid().optional(),
});
export type SendOtpInput = z.infer<typeof sendOtpInputSchema>;

export const verifyOtpInputSchema = z.object({
  phoneNumber: z.string(),
  otp: z.string()
});
export type VerifyOtpInput = z.infer<typeof verifyOtpInputSchema>;