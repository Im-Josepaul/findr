import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Response } from 'express';
import { map } from 'rxjs';
import { SuccessResponse } from './response-middleware';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    const res = context.switchToHttp().getResponse<Response>();

    return next.handle().pipe(
      map(<T>(body: SuccessResponse<T>) => {
        res.status(body.statusCode ?? 200);

        return {
          success: true,
          data: body.data,
          message: body.message ?? 'Request completed successfully',
        };
      }),
    );
  }
}
