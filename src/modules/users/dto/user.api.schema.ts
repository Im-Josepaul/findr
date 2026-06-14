import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const createUserInputSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  password: z.string().min(8),
  phone: z.string().length(10),
});

export class CreateUserDto extends createZodDto(createUserInputSchema) {}
