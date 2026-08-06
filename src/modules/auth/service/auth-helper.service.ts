import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { createHash } from "crypto";
import ms, { type StringValue } from "ms";
import { SessionRepository } from '../repository/auth-helper.repository';
import { CreateSessionInput, JwtPayload } from '../types/index';

@Injectable()
export class SessionService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly sessionRepository: SessionRepository,
    ) {}

    async createUserSession(input: CreateSessionInput) {
        const payload:JwtPayload = {
            sub: input.userId,
            phone: input.phoneNumber
        }

        const accessToken = await this.jwtService.signAsync(payload, {
            secret: process.env.JWT_ACCESS_SECRET_KEY,
            expiresIn: process.env.JWT_ACCESS_EXPIRES as StringValue
        });

        const refreshToken = await this.jwtService.signAsync(payload, {
            secret: process.env.JWT_REFRESH_SECRET_KEY,
            expiresIn: process.env.JWT_REFRESH_EXPIRES as StringValue,
        });
        const refreshTokenHash = this.hashRefreshToken(refreshToken);

        const session = await this.sessionRepository.createUserSession({
            userId: input.userId,
            authCodeId: input.authCodeId,
            refreshTokenHash: refreshTokenHash,
            expiresAt: new Date(Date.now() + ms(process.env.JWT_REFRESH_EXPIRES as StringValue))
        });

        return {
            accessToken,
            refreshToken,
            sessionId: session.sessionId
        }
    }

    async refreshAccessToken(refreshToken: string) {
        let payload: JwtPayload;

        try {
            payload = await this.jwtService.verifyAsync<JwtPayload>(refreshToken, {
                secret: process.env.JWT_REFRESH_SECRET_KEY,
            });
        } catch {
            throw new UnauthorizedException('Invalid or expired refresh token');
        }
        
        const session = await this.sessionRepository.getActiveSessionByRefreshTokenHash(
            this.hashRefreshToken(refreshToken),
        );

        if (!session || session.userId !== payload.sub) {
            throw new UnauthorizedException('Invalid or expired refresh token');
        }

        const accessToken = await this.jwtService.signAsync({
            sub: payload.sub,
            phone: payload.phone
        }, {
            secret: process.env.JWT_ACCESS_SECRET_KEY,
            expiresIn: process.env.JWT_ACCESS_EXPIRES as StringValue,
        });

        await this.sessionRepository.updateLastUsedAt(session.sessionId);

        return { accessToken };
    }

    async logout(refreshToken: string) {
        let payload: JwtPayload;

        try {
            payload = await this.jwtService.verifyAsync<JwtPayload>(refreshToken, {
                secret: process.env.JWT_REFRESH_SECRET_KEY,
            });
        } catch {
            throw new UnauthorizedException('Invalid or expired refresh token');
        }

        const session = await this.sessionRepository.getActiveSessionByRefreshTokenHash(
            this.hashRefreshToken(refreshToken),
        );

        if (!session || session.userId !== payload.sub) {
            throw new UnauthorizedException('Invalid or expired refresh token');
        }

        await this.sessionRepository.revokeSession(session.sessionId);
    }

    private hashRefreshToken(token: string): string {
        return createHash("sha256").update(token).digest("hex");
    }

}
