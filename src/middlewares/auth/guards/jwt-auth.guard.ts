import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { config as loadEnv } from 'dotenv';
import { JwtService } from '@nestjs/jwt';
import {
  AuthenticatedRequest,
  JwtPayload,
} from '../interfaces/jwt-payload.interface';

loadEnv({ path: '.env.development.local' });

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly jwtService: JwtService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>('isPublic', [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Missing bearer token');
    }

    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
        // Access tokens are issued with this secret in SessionService.
        // Supplying it here also prevents refresh tokens from authenticating API calls.
        secret: process.env.JWT_ACCESS_SECRET_KEY,
      });

      if (!payload.sub) {
        throw new UnauthorizedException('Invalid bearer token payload');
      }

      request.user = {
        userId: payload.sub,
        phone: payload.phone,
      };
    } catch {
      throw new UnauthorizedException('Invalid bearer token');
    }

    return true;
  }

  private extractTokenFromHeader(
    request: AuthenticatedRequest,
  ): string | undefined {
    const authorization = request.headers.authorization;
    if (!authorization) {
      return undefined;
    }

    const [type, token, ...extra] = authorization.trim().split(/\s+/);
    return type?.toLowerCase() === 'bearer' && token && extra.length === 0
      ? token
      : undefined;
  }
}
