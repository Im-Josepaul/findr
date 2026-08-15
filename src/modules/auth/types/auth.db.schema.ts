import z from 'zod';

export enum AuthPurpose {
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  VERIFY_PHONE = 'VERIFY_PHONE',
  RESET_PASSWORD = 'RESET_PASSWORD',
}

export const verifyOtpDBInputSchema = z.object({
  phoneNumber: z.string(),
  otp: z.string(),
  purpose: z.enum(AuthPurpose),
});
export type VerifyOtpDBInput = z.infer<typeof verifyOtpDBInputSchema>;

export const getSessionByIdDBInputSchema = z.object({
  authId: z.uuid(),
  purpose: z.enum(AuthPurpose),
});
export type GetSessionByIdDBInput = z.infer<typeof getSessionByIdDBInputSchema>;
