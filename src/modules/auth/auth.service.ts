import { Injectable } from '@nestjs/common';
import { AuthRepository } from './auth.repository';
import { SendOtpInput } from './types/index';

@Injectable()
export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}

  async sendOtp(input: SendOtpInput) {
    const result = await this.authRepository.getUserByNumber(input);
    return {
      "name": result?.name,
      "phone": result?.phone,
      "userId": result?.id
    }
  }
}
