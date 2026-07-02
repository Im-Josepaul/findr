import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { map } from 'rxjs';
import { SuccessResponse } from './response-middleware';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    const res = context.switchToHttp().getResponse();

    return next.handle().pipe(
      map(<T>(body: SuccessResponse<T>) => {
        res.status(body.statusCode ?? 200);

        return {
          success: true,
          message: body.message ?? 'Request completed successfully',
          data: body.data
        };
      }),
    );
  }
}