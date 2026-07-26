import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { HealthController } from './app.controller';
import { HealthService } from './app.service';
import {
  UsersModule,
  AuthModule,
} from './modules/index';
import { DrizzleModule } from './db/drizzle.module';
import { JwtAuthGuard } from './middlewares';
import { LookupModule } from './modules/lookup/lookup.module';

@Module({
  imports: [DrizzleModule, UsersModule, AuthModule, LookupModule],
  controllers: [HealthController],
  providers: [
    HealthService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
