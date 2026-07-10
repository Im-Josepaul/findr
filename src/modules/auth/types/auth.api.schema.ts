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

export const loginInputSchema = z.object({
  authId: z.uuid()
});
export type LoginInput = z.infer<typeof loginInputSchema>;