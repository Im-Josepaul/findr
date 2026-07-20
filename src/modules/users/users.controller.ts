import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import {
  createUserInputSchema,
  type CreateUserInput 
} from './types/index.js';
import { Public, success } from '@middlewares/index';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  
  @Public()
  @Post('create-user')
  async createUser(@Body() body: CreateUserInput) {
    const input = createUserInputSchema.parse(body);

    const result = await this.usersService.createUser(input);
    return success(result,'User Created successful',201);
  }
}
