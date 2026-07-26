import { Injectable } from '@nestjs/common';
import { DrizzleService } from '@db/drizzle.service';
import { tblCategories } from '@db/schema/index';

@Injectable()
export class LookupRepository {
    constructor(private readonly dbService: DrizzleService) {}

    async getCategories(){
        const [categories] = await this.dbService.db
            .select({
                id: tblCategories.id,
                name: tblCategories.name,
                slug: tblCategories.slug
            })
            .from(tblCategories)
        
        return categories;
    }
}