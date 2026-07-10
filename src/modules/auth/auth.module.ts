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
import { UserRepository } from '../users/index'

@Module({
  imports: [
    JwtModule.register({}),
    DrizzleModule
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthRepository, UserRepository, SessionService, SessionRepository],
  exports: [JwtModule],
})
export class AuthModule {}
