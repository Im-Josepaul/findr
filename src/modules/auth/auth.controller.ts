import { Controller, Get, Post, Body } from '@nestjs/common';
import { success, Public } from '@middlewares/index';
import { AuthService } from './service/auth.service';
import {
  sendOtpInputSchema, 
  verifyOtpInputSchema,
  loginInputSchema,
  type SendOtpInput, 
  type VerifyOtpInput, 
  type LoginInput
} from './types/index';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('send-otp')
  async sendOtp(@Body() body: SendOtpInput) {
    const input = sendOtpInputSchema.parse(body);

    await this.authService.sendOtp(input);
    return success(true,'OTP sent successfully',201);
  }

  @Public()
  @Post('verify-otp')
  async verifyOtp(@Body() body: VerifyOtpInput) {
    const input = verifyOtpInputSchema.parse(body);

    const result = await this.authService.verifyOtp(input);
    return success(result,'OTP verified successfully',200);
  }

  @Public()
  @Post('login')
  async login(@Body() body: LoginInput) {
    const input = loginInputSchema.parse(body);

    const result = await this.authService.login(input);
    return success(result,'User Login successful',200);
  }

  @Public()
  @Get('get-otp')
  async getOtp(@Body() body: SendOtpInput) {
    const input = sendOtpInputSchema.parse(body);
    
    const result = await this.authService.getOtpForLogin(input);
    return success(result,'Otp for login fetched',200);
  }
}
