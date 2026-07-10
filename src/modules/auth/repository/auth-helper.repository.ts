import { Injectable } from '@nestjs/common';
import { DrizzleService } from '@db/drizzle.service';
import { and, eq, isNull, isNotNull } from 'drizzle-orm';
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
}