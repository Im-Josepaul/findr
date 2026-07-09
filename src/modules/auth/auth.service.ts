import { Injectable } from '@nestjs/common';
import { NotFoundException } from '@nestjs/common';
import { AuthRepository } from './auth.repository';
import { SendOtpInput } from './types/index';

@Injectable()
export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}

  async sendOtp(input: SendOtpInput) {
    const userDetails = await this.authRepository.getUserByPhoneNumber(input);
    if(!userDetails) {
      throw new NotFoundException('User not found');
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const result = await this.authRepository.registerOtp({
      phoneNumber: userDetails.phone,
      purpose: 'LOGIN',
      codeHash: otp,
      userId: userDetails.id,
      expiresAt: new Date(Date.now() + 2 * 60 * 1000)
    })

    if(!result) {
      throw new NotFoundException('Failed to register OTP. Try again later.');
    }
    return result;
  }
}
