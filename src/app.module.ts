import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { DrizzleModule } from './db/drizzle.module';

@Module({
  imports: [DrizzleModule, UsersModule, AuthModule],
})
export class AppModule {}
