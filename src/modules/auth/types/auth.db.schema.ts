import z from "zod";

export enum AuthPurpose {
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  VERIFY_PHONE = 'VERIFY_PHONE',
  RESET_PASSWORD = 'RESET_PASSWORD',
}

const verifyOtpDBSchema = z.object({
    phoneNumber: z.string(),
    otp: z.string(),
    purpose: z.enum(AuthPurpose)
})
export type VerifyOtpDB = z.infer<typeof verifyOtpDBSchema>