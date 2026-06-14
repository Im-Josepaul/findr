import { Controller, Get, Post, Body } from '@nestjs/common';
import { fail, success } from './middlewares/index';
import { HealthService } from './app.service';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  health() {
    return success(this.healthService.health());
  }

  @Post()
  healthMessage(@Body() input: {message: string}) {
    return fail(this.healthService.healthMessage(input));
  }
}
