import {
  index,
  numeric,
  pgTable,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { subCategories } from '../pre-set/subCategories';

export const subCategoryLocations = pgTable(
  'sub_category_locations',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    subCategoryId: uuid('sub_category_id')
      .notNull()
      .references(() => subCategories.id, { onDelete: 'cascade' }),
    addressLine: varchar('address_line', { length: 255 }),
    city: varchar('city', { length: 120 }),
    state: varchar('state', { length: 120 }),
    country: varchar('country', { length: 120 }),
    postalCode: varchar('postal_code', { length: 30 }),
    latitude: numeric('latitude', { precision: 10, scale: 7 }),
    longitude: numeric('longitude', { precision: 10, scale: 7 }),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('sub_category_locations_sub_category_id_idx').on(table.subCategoryId),
  ],
);

export type SubCategoryLocation = typeof subCategoryLocations.$inferSelect;
export type NewSubCategoryLocation = typeof subCategoryLocations.$inferInsert;
