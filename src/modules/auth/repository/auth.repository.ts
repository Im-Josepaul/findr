import { Injectable } from '@nestjs/common';
import { DrizzleService } from '@db/drizzle.service';
import { and, eq, isNull, isNotNull, desc } from 'drizzle-orm';
import { 
    InsertTblAuthCode,
    tblAuthCodes
} from '@db/schema/index';
import { GetOtpDBInput, GetSessionByIdDBInput, VerifyOtpDBInput } from '../types/index';

@Injectable()
export class AuthRepository {
    constructor(private readonly dbService: DrizzleService) {}

    async registerOtp(input: InsertTblAuthCode) {
        const [result] = await this.dbService.db
            .insert(tblAuthCodes)
            .values({
                phoneNumber: input.phoneNumber,
                purpose: input.purpose,
                codeHash: input.codeHash,
                expiresAt: input.expiresAt,
                userId: input.userId
            })
            .returning({
                authId: tblAuthCodes.id,
            });
        return result;
    }

    async verifyOtp(input: VerifyOtpDBInput){
        const [authSession] = await this.dbService.db
            .select({
                authId: tblAuthCodes.id,
            })
            .from(tblAuthCodes)
            .where(
                and(
                    eq(tblAuthCodes.phoneNumber, input.phoneNumber),
                    eq(tblAuthCodes.codeHash, input.otp),
                    eq(tblAuthCodes.purpose, input.purpose),
                    isNull(tblAuthCodes.verifiedAt),
                )
            )
            .orderBy(desc(tblAuthCodes.id))
            .limit(1);
        
        if(authSession) {
            await this.dbService.db
            .update(tblAuthCodes)
            .set({
                verifiedAt: new Date(),
            })
            .where(
                and(
                    eq(tblAuthCodes.id, authSession.authId),

                )
            )
        }
        
        return authSession;
    }

    async getSessionById(input: GetSessionByIdDBInput) {
        const [authSession] = await this.dbService.db
            .select({
                authId: tblAuthCodes.id,
                phoneNumber: tblAuthCodes.phoneNumber,
                userId: tblAuthCodes.userId,
                expiresAt: tblAuthCodes.expiresAt
            })
            .from(tblAuthCodes)
            .where(
                and(
                    eq(tblAuthCodes.id, input.authId),
                    eq(tblAuthCodes.purpose, input.purpose),
                    isNull(tblAuthCodes.consumedAt),
                    isNotNull(tblAuthCodes.verifiedAt)
                )
            )
            .limit(1);
        return authSession;
    }

    async getOtpForLogin(input: GetOtpDBInput) {
        const [authCode] = await this.dbService.db
            .select({
                authCode: tblAuthCodes.codeHash,
            })
            .from(tblAuthCodes)
            .where(
                eq(tblAuthCodes.phoneNumber, input.phoneNumber)
            )
            .orderBy(desc(tblAuthCodes.createdAt))
            .limit(1);
        return authCode;
    }
}
