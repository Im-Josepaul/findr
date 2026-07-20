import { Module } from '@nestjs/common';
import { 
  UsersService,
  UsersController,
  UserRepository
} from './index';

@Module({
  controllers: [UsersController],
  providers: [UsersService,UserRepository],
  exports: [UsersService],
})
export class UsersModule {}
