import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HealthService } from './app.service';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  health() {
    return this.healthService.health();
  }

  @Post()
  healthMessage(@Body() input: {message: string}) {
    return this.healthService.healthMessage(input);
  }
}
