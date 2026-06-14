import { Module } from '@nestjs/common';
import { HealthController } from './app.controller';  
import { HealthService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { DrizzleModule } from './db/drizzle.module';

@Module({
  imports: [DrizzleModule, UsersModule, AuthModule],
  controllers: [HealthController],
  providers: [HealthService]
})
export class AppModule {}
