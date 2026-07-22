import {
  index,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
  integer
} from 'drizzle-orm/pg-core';
import { tblCategories } from './tblCategories';
import { tblUsers } from '../users/tblUsers';

export const tblListings = pgTable(
  'tbl_listings',
  {
    id: integer('id').generatedAlwaysAsIdentity().primaryKey(),
    ownerUserId: uuid('owner_user_id').references(() => tblUsers.id, {
      onDelete: 'set null',
    }),
    categoryId: integer('category_id').references(() => tblCategories.id, {
      onDelete: 'set null',
    }),
    title: varchar('title', { length: 180 }).notNull(),
    description: text('description'),
    status: varchar('status', { length: 40 }).default('draft').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('tbl_listings_owner_user_id_idx').on(table.ownerUserId),
    index('tbl_listings_category_id_idx').on(table.categoryId),
    index('tbl_listings_status_idx').on(table.status),
  ],
);

export type TblListing = typeof tblListings.$inferSelect;
export type NewTblListing = typeof tblListings.$inferInsert;
