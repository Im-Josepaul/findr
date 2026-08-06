import { Controller, Get, Post, Body } from '@nestjs/common';
import { success, Public } from '@middlewares/index';
import { AuthService } from './service/auth.service';
import {
  sendOtpInputSchema, 
  verifyOtpInputSchema,
  loginInputSchema,
  refreshTokenInputSchema,
  type SendOtpInput, 
  type VerifyOtpInput, 
  type LoginInput,
  type RefreshTokenInput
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
  @Post('refresh')
  async refresh(@Body() body: RefreshTokenInput) {
    const input = refreshTokenInputSchema.parse(body);

    const result = await this.authService.refresh(input);
    return success(result, 'Access token refreshed successfully', 200);
  }

  @Public()
  @Post('logout')
  async logout(@Body() body: RefreshTokenInput) {
    const input = refreshTokenInputSchema.parse(body);

    await this.authService.logout(input);
    return success(true, 'User logged out successfully', 200);
  }

  @Public()
  @Get('get-otp')
  async getOtp(@Body() body: SendOtpInput) {
    const input = sendOtpInputSchema.parse(body);
    
    const result = await this.authService.getOtpForLogin(input);
    return success(result,'Otp for login fetched',200);
  }
}
