import { Injectable } from '@nestjs/common';
import { DrizzleService } from '@db/drizzle.service';
import { and, eq, gt, isNull } from 'drizzle-orm';
import { 
    userSessions
} from '@db/schema/index';
import { CreateSessionDBInput } from '../types/index';

@Injectable()
export class SessionRepository {
    constructor(private readonly dbService: DrizzleService) {}

    async createUserSession(input: CreateSessionDBInput){
        const [session] = await this.dbService.db
            .insert(userSessions)
            .values({
                userId: input.userId,
                authCodeId: input.authCodeId,
                refreshTokenHash: input.refreshTokenHash,
                expiresAt: input.expiresAt
            })
            .returning({
                sessionId: userSessions.sessionId,
            });
        return session;
    }

    async getActiveSessionByRefreshTokenHash(refreshTokenHash: string) {
        const [session] = await this.dbService.db
            .select({
                sessionId: userSessions.sessionId,
                userId: userSessions.userId,
            })
            .from(userSessions)
            .where(and(
                eq(userSessions.refreshTokenHash, refreshTokenHash),
                isNull(userSessions.revokedAt),
                gt(userSessions.expiresAt, new Date()),
            ));

        return session;
    }

    async updateLastUsedAt(sessionId: string) {
        await this.dbService.db
            .update(userSessions)
            .set({ lastUsedAt: new Date() })
            .where(eq(userSessions.sessionId, sessionId));
    }

    async revokeSession(sessionId: string) {
        await this.dbService.db
            .update(userSessions)
            .set({ revokedAt: new Date() })
            .where(eq(userSessions.sessionId, sessionId));
    }
}
