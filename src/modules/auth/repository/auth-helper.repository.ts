import { Injectable } from '@nestjs/common';
import { DrizzleService } from '@db/drizzle.service';
import { and, eq, gt, isNull } from 'drizzle-orm';
import { 
    tblUserSessions
} from '@db/schema/index';
import { CreateSessionDBInput } from '../types/index';

@Injectable()
export class SessionRepository {
    constructor(private readonly dbService: DrizzleService) {}

    async createUserSession(input: CreateSessionDBInput){
        const [session] = await this.dbService.db
            .insert(tblUserSessions)
            .values({
                userId: input.userId,
                authCodeId: input.authCodeId,
                refreshTokenHash: input.refreshTokenHash,
                expiresAt: input.expiresAt
            })
            .returning({
                sessionId: tblUserSessions.sessionId,
            });
        return session;
    }

    async getActiveSessionByRefreshTokenHash(refreshTokenHash: string) {
        const [session] = await this.dbService.db
            .select({
                sessionId: tblUserSessions.sessionId,
                userId: tblUserSessions.userId,
            })
            .from(tblUserSessions)
            .where(and(
                eq(tblUserSessions.refreshTokenHash, refreshTokenHash),
                isNull(tblUserSessions.revokedAt),
                gt(tblUserSessions.expiresAt, new Date()),
            ));

        return session;
    }

    async updateLastUsedAt(sessionId: string) {
        await this.dbService.db
            .update(tblUserSessions)
            .set({ lastUsedAt: new Date() })
            .where(eq(tblUserSessions.sessionId, sessionId));
    }

    async revokeSession(sessionId: string) {
        await this.dbService.db
            .update(tblUserSessions)
            .set({ revokedAt: new Date() })
            .where(eq(tblUserSessions.sessionId, sessionId));
    }
}
