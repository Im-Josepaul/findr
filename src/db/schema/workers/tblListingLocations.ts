import {
  index,
  numeric,
  pgTable,
  timestamp,
  uuid,
  varchar,
  integer
} from 'drizzle-orm/pg-core';
import { tblListings } from '../pre-set/tblListings';

export const tblListingLocations = pgTable(
  'tbl_listing_locations',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    listingId: integer('listing_id')
      .notNull()
      .references(() => tblListings.id, { onDelete: 'cascade' }),
    addressLine: varchar('address_line', { length: 255 }),
    city: varchar('city', { length: 120 }),
    state: varchar('state', { length: 120 }),
    country: varchar('country', { length: 120 }),
    postalCode: varchar('postal_code', { length: 30 }),
    latitude: numeric('latitude', { precision: 10, scale: 7 }),
    longitude: numeric('longitude', { precision: 10, scale: 7 }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index('tbl_listing_locations_listing_id_idx').on(table.listingId)],
);

export type TblListingLocation = typeof tblListingLocations.$inferSelect;
export type NewTblListingLocation = typeof tblListingLocations.$inferInsert;
