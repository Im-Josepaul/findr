import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { Logger } from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      message = this.getExceptionMessage(exception);
    }
    this.logger.error(`HTTP Exception: `,exception);

    response.status(statusCode).json({
      success: false,
      message
    });
  }

  private getExceptionMessage(exception: HttpException): string {
    const error = exception.getResponse();

    if (typeof error === 'string') {
      return error;
    }

    if (typeof error === 'object' && error !== null && 'message' in error) {
      const errorMessage = (error as { message: string | string[] }).message;
      return Array.isArray(errorMessage)
        ? errorMessage.join(', ')
        : errorMessage;
    }

    return exception.message;
  }
}
