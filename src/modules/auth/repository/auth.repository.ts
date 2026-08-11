import { Injectable } from '@nestjs/common';
import { DrizzleService } from '@db/drizzle.service';
import { and, eq, isNull, isNotNull, desc } from 'drizzle-orm';
import { 
    InsertAuthCode,
    authCodes
} from '@db/schema/index';
import { GetSessionByIdDBInput, VerifyOtpDBInput } from '../types/index';

@Injectable()
export class AuthRepository {
    constructor(private readonly dbService: DrizzleService) {}

    async registerOtp(input: InsertAuthCode) {
        const [result] = await this.dbService.db
            .insert(authCodes)
            .values({
                phoneNumber: input.phoneNumber,
                purpose: input.purpose,
                codeHash: input.codeHash,
                expiresAt: input.expiresAt,
                userId: input.userId
            })
            .returning({
                authId: authCodes.id,
            });
        return result;
    }

    async verifyOtp(input: VerifyOtpDBInput){
        const [authSession] = await this.dbService.db
            .select({
                authId: authCodes.id,
            })
            .from(authCodes)
            .where(
                and(
                    eq(authCodes.phoneNumber, input.phoneNumber),
                    eq(authCodes.codeHash, input.otp),
                    eq(authCodes.purpose, input.purpose),
                    isNull(authCodes.verifiedAt),
                )
            )
            .orderBy(desc(authCodes.id))
            .limit(1);
        
        if(authSession) {
            await this.dbService.db
            .update(authCodes)
            .set({
                verifiedAt: new Date(),
            })
            .where(
                and(
                    eq(authCodes.id, authSession.authId),

                )
            )
        }
        
        return authSession;
    }

    async getSessionById(input: GetSessionByIdDBInput) {
        const [authSession] = await this.dbService.db
            .select({
                authId: authCodes.id,
                phoneNumber: authCodes.phoneNumber,
                userId: authCodes.userId,
                expiresAt: authCodes.expiresAt
            })
            .from(authCodes)
            .where(
                and(
                    eq(authCodes.id, input.authId),
                    eq(authCodes.purpose, input.purpose),
                    isNull(authCodes.consumedAt),
                    isNotNull(authCodes.verifiedAt)
                )
            )
            .limit(1);
        return authSession;
    }
}
