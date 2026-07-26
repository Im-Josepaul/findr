import { Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm'
import { DrizzleService } from '@db/drizzle.service';
import { tblCategories } from '@db/schema/index';
import { GetCategoriesDBInput } from './types/lookup.db.schema';

@Injectable()
export class LookupRepository {
    constructor(private readonly dbService: DrizzleService) {}

    async getCategories(input?: GetCategoriesDBInput) {
        const query = this.dbService.db
            .select({
                id: tblCategories.id,
                name: tblCategories.name,
                slug: tblCategories.slug
            })
            .from(tblCategories);

        if (input?.slug !== undefined) {
            return query.where(eq(tblCategories.slug, input.slug));
        }
        
        return query;
    }
}
