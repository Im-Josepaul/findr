import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { DrizzleModule } from '@db/drizzle.module';
import { 
  AuthController,
  AuthService,
  AuthRepository,
  SessionService,
  SessionRepository
} from './index';
import { UsersModule } from '../users/index'

@Module({
  imports: [
    JwtModule.register({}),
    DrizzleModule,
    UsersModule
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthRepository, SessionService, SessionRepository],
  exports: [JwtModule],
})
export class AuthModule {}
