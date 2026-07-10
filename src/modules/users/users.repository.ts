import { Injectable } from '@nestjs/common';
import { DrizzleService } from '@db/drizzle.service';
import { eq } from 'drizzle-orm';
import { tblUsers} from '@db/schema/index';
import { FindUserDBInput } from './types/index';

@Injectable()
export class UserRepository {
    constructor(private readonly dbService: DrizzleService) {}

    async getUserByPhoneNumber(input: FindUserDBInput){
        const [user] = await this.dbService.db
            .select()
            .from(tblUsers)
            .where(eq(tblUsers.phone, input.phoneNumber))
            .limit(1);
        return user;
    }
}