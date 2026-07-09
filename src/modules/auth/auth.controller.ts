import { Controller, Post, Body } from '@nestjs/common';
import { success, Public } from '@middlewares/index';
import { AuthService } from './auth.service';
import { sendOtpInputSchema, verifyOtpInputSchema } from './types/index';
import type {SendOtpInput, VerifyOtpInput} from './types/index';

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
}
