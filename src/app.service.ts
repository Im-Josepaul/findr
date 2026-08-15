import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  health() {
    return 'Findr API is healthy';
  }

  healthMessage(input: { message: string }) {
    return `Findr API is healthy. Message: ${input.message}`;
  }
}
