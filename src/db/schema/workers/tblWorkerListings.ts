import { index, pgTable, timestamp, uniqueIndex, uuid, integer } from 'drizzle-orm/pg-core';
import { tblListings } from '../pre-set/tblListings';
import { tblWorkers } from './tblWorkers';

export const tblWorkerListings = pgTable(
  'tbl_worker_listings',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    workerId: uuid('worker_id')
      .notNull()
      .references(() => tblWorkers.id, { onDelete: 'cascade' }),
    listingId: integer('listing_id')
      .notNull()
      .references(() => tblListings.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex('tbl_worker_listings_worker_listing_unique').on(
      table.workerId,
      table.listingId,
    ),
    index('tbl_worker_listings_worker_id_idx').on(table.workerId),
    index('tbl_worker_listings_listing_id_idx').on(table.listingId),
  ],
);

export type TblWorkerListing = typeof tblWorkerListings.$inferSelect;
export type NewTblWorkerListing = typeof tblWorkerListings.$inferInsert;
