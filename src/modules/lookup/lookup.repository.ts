import { Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm'
import { DrizzleService } from '@db/drizzle.service';
import { categories, subCategories } from '@db/schema/index';
import { GetCategoriesDBInput, GetListingsDBInput } from './types/lookup.db.schema';

@Injectable()
export class LookupRepository {
    constructor(private readonly dbService: DrizzleService) {}

    async getCategories(input?: GetCategoriesDBInput) {
        const query = this.dbService.db
            .select({
                id: categories.id,
                name: categories.name,
                slug: categories.slug
            })
            .from(categories);

        if (input?.slug !== undefined) {
            return query.where(eq(categories.slug, input.slug));
        }
        
        return query;
    }

    async getListings(input?: GetListingsDBInput) {
        const query = this.dbService.db
            .select({
                id: subCategories.id,
                categoryId: subCategories.categoryId,
                title: subCategories.title,
                description: subCategories.description,
                status: subCategories.status
            })
            .from(subCategories);

        if (input?.categoryId !== undefined) {
            return query.where(eq(subCategories.categoryId, input.categoryId));
        }
        
        return query;
    }
}
