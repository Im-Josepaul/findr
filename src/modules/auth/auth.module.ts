import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { DrizzleModule } from '@db/drizzle.module';
import { 
  AuthController,
  AuthService,
  AuthRepository
} from './index';

@Module({
  imports: [
    JwtModule.register({}),
    DrizzleModule
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthRepository],
  exports: [JwtModule],
})
export class AuthModule {}
