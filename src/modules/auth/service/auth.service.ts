import { Injectable,NotFoundException } from '@nestjs/common';
import { AuthRepository } from '../repository/auth.repository';
import { UsersService } from '../../users/index';
import { SessionService } from './auth-helper.service'
import { 
  SendOtpInput, 
  VerifyOtpInput,
  AuthPurpose,
  LoginInput
} from '../types/index';

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly userService: UsersService,
    private readonly sessionService: SessionService
  ) {}

  async sendOtp(input: SendOtpInput) {
    const userDetails = await this.userService.getUserByNumber(input);
    if(!userDetails) {
      throw new NotFoundException('User not found');
    }

    // const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otp = '1234';
    const expiresAt = new Date(Date.now() + 2 * 60 * 1000);

    console.log("Creating session at:", new Date(Date.now()).toISOString());
    console.log("Expires at:", expiresAt.toISOString());

    const result = await this.authRepository.registerOtp({
      phoneNumber: userDetails.phone,
      purpose: 'LOGIN',
      codeHash: otp,
      userId: userDetails.id,
      expiresAt: expiresAt
    })

    if(!result) {
      throw new NotFoundException('Failed to register OTP. Try again later.');
    }
    return result;
  }

  async verifyOtp(input: VerifyOtpInput) {
    const authSession = await this.authRepository.verifyOtp({
      phoneNumber: input.phoneNumber,
      otp: input.otp,
      purpose: AuthPurpose.LOGIN
    });

    if(!authSession) {
      throw new NotFoundException('Invalid OTP');
    }
    return authSession;
  }

  async login(input: LoginInput) {
    const authSession = await this.authRepository.getSessionById({
      authId: input.authId,
      purpose: AuthPurpose.LOGIN
    });

    if(!authSession) {
      throw new NotFoundException('Could not find session for login');
    }
    const expiresAt = authSession.expiresAt.getTime();
    const currentTime = Date.now();
    console.log("Session expire at DB raw data: ",authSession.expiresAt)
    console.log("Session expire at: ",expiresAt)
    console.log("Current time: ",currentTime)
    if(expiresAt < currentTime) {
      throw new NotFoundException('Session expired. Please request a new OTP');
    }

    const userDetails = await this.userService.getUserByNumber({
      phoneNumber: authSession.phoneNumber,
      ...(authSession.userId && {userId: authSession.userId})
    });
    if(!userDetails) {
      throw new NotFoundException('User not found');
    }

    const session = await this.sessionService.createUserSession({
      userId: userDetails.id,
      phoneNumber: userDetails.phone,
      authCodeId: authSession.authId
    });
    if(!session) {
      throw new NotFoundException('User login Failed. Please try again later');
    }

    return session;
  }

  async getOtpForLogin(input: SendOtpInput){
    const otp = await this.authRepository.getOtpForLogin(input);

    return otp.authCode;
  }
}
