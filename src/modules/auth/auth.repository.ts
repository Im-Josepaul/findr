import { Injectable } from '@nestjs/common';
import { DrizzleService } from '@db/drizzle.service';
import { eq } from 'drizzle-orm';
import { 
    insertTblAuthCode,
    tblUsers
} from '@db/schema/index';
import {SendOtpInput} from './types/index';

@Injectable()
export class AuthRepository {
    constructor(private readonly dbService: DrizzleService) {}

    registerOtp(input: insertTblAuthCode) {
    
    }

    async getUserByNumber(input: SendOtpInput) {
        const user = await this.dbService.db.query.tblUsers.findFirst({
            where: eq(tblUsers.phone, input.phoneNumber),
        });
        return user;
    }
}
