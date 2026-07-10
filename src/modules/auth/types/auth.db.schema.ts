import z from "zod";

export enum AuthPurpose {
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  VERIFY_PHONE = 'VERIFY_PHONE',
  RESET_PASSWORD = 'RESET_PASSWORD',
}

const verifyOtpDBInputSchema = z.object({
    phoneNumber: z.string(),
    otp: z.string(),
    purpose: z.enum(AuthPurpose)
})
export type VerifyOtpDBInput = z.infer<typeof verifyOtpDBInputSchema>

const getSessionByIdDBInputSchema = z.object({
  authId: z.uuid(),
  purpose: z.enum(AuthPurpose)
})
export type GetSessionByIdDBInput = z.infer<typeof getSessionByIdDBInputSchema>

const getOtpDBInputSchema = z.object({
  phoneNumber: z.string(),
  userId: z.uuid().optional(),
});
export type GetOtpDBInput = z.infer<typeof getOtpDBInputSchema>;