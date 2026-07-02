import {
  Controller,
  Get,
  Post,
  Body,
  BadRequestException,
} from '@nestjs/common';
import { Public, success } from '@middlewares/index';
import { HealthService } from './app.service';

@Public()
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  health() {
    return success(this.healthService.health());
  }

  @Post()
  healthMessage(@Body() input: { message: string }) {
    throw new BadRequestException(this.healthService.healthMessage(input));
  }
}
