import z from 'zod';

export const jwtPayload = z.object({
  sub: z.uuid(),
  phone: z.string(),
});
export type JwtPayload = z.infer<typeof jwtPayload>;

export const createSessionInputSchema = z.object({
  userId: z.uuid(),
  phoneNumber: z.string(),
  authCodeId: z.uuid(),
});
export type CreateSessionInput = z.infer<typeof createSessionInputSchema>;

export const createSessionDBInputSchema = z.object({
  userId: z.uuid(),
  authCodeId: z.uuid(),
  refreshTokenHash: z.string(),
  expiresAt: z.date(),
});
export type CreateSessionDBInput = z.infer<typeof createSessionDBInputSchema>;
