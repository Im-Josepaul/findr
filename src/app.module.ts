import { Module } from '@nestjs/common';
import { HealthController } from './app.controller';  
import { HealthService } from './app.service';
import { 
  UsersModule,
  AuthModule
} from './modules/index';
import { DrizzleModule } from './db/drizzle.module';

@Module({
  imports: [DrizzleModule, UsersModule, AuthModule],
})
export class AppModule {}
