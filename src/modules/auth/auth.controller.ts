import { Controller, Post, Body } from '@nestjs/common';
import { success, Public } from '@middlewares/index';
import { AuthService } from './auth.service';
import { sendOtpInputSchema } from './types/index';
import type {SendOtpInput} from './types/index';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('send-otp')
  async sendOtp(@Body() body: SendOtpInput) {
    const input = sendOtpInputSchema.parse(body);

    const result = await this.authService.sendOtp(input);
    return success(result,'OTP sent successfully',201);
  }
}
