import { createZodDto } from 'nestjs-zod';
import { createUserInputSchema } from './user.api.schema';

export class UpdateUserDto extends createZodDto(
  createUserInputSchema.partial(),
) {}
