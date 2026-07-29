import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { DrizzleService } from '@db/drizzle.service';
import { eq } from 'drizzle-orm';
import { tblUsers} from '@db/schema/index';
import { CreateUserDBInput, FindUserDBInput } from './types/index';

@Injectable()
export class UserRepository {
    constructor(private readonly dbService: DrizzleService) {}

    async getUserByNumber(input: FindUserDBInput){
        const [user] = await this.dbService.db
            .select()
            .from(tblUsers)
            .where(eq(tblUsers.phone, input.phoneNumber))
            .limit(1);
        return user;
    }

    async createUserByPhoneNumber(input: CreateUserDBInput){
        const [user] = await this.dbService.db
            .insert(tblUsers)
            .values({
                name: input.name,
                phone: input.phoneNumber,
                email: input.email
            })
            .returning({
                userId: tblUsers.id,
            })
        
        if(!user){
            throw new InternalServerErrorException('Failed to create user. Please try again later.');
        }
        return user;
    }
}