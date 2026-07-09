import { Injectable } from '@nestjs/common';
import { DrizzleService } from '@db/drizzle.service';
import { and, eq, isNull } from 'drizzle-orm';
import { 
    InsertTblAuthCode,
    tblUsers,
    tblAuthCodes
} from '@db/schema/index';
import {
    SendOtpInput,
    VerifyOtpDB
} from './types/index';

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

    async verifyOtp(input: VerifyOtpDB){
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

    async getUserByPhoneNumber(input: SendOtpInput){
        const [user] = await this.dbService.db
            .select({
                id: tblUsers.id,
                name: tblUsers.name,
                phone: tblUsers.phone,
            })
            .from(tblUsers)
            .where(eq(tblUsers.phone, input.phoneNumber))
            .limit(1);
        return user;
    }
}
