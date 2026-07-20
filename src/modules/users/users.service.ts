import { Injectable, ConflictException } from '@nestjs/common';
import { UserRepository } from './users.repository';
import { CreateUserInput, FindUserDBInput } from './types';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UserRepository) {}

  findAll() {
    return `This action returns all users`;
  }

  async createUser(input: CreateUserInput){
    const user = await this.getUserByNumber({phoneNumber: input.phoneNumber})
    if(user){
      throw new ConflictException(`User with this number already exists.`)
    }
    const result = await this.usersRepository.createUserByPhoneNumber(input)
    return result;
  }

  async getUserByNumber(input: FindUserDBInput) {
    return this.usersRepository.getUserByNumber(input)
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
