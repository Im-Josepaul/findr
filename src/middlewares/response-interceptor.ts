import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { map } from 'rxjs';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    const res = context.switchToHttp().getResponse();

    return next.handle().pipe(
      map((body) => {
        let statusCode: number;
        let responseBody: any;

        if (body?._responseType === 'success') {
          statusCode = body.statusCode ?? 200;
          responseBody = {
            success: true,
            data: body.data,
            message: body.message,
          };
        } else {
          statusCode = body.statusCode ?? 400;
          responseBody = {
            success: false,
            message: body.message,
          };
        }

        res.status(statusCode);
        return responseBody;
      }),
    );
  }
}