import {
  index,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { tblUsers } from '../users/tblUsers';

export const tblWorkers = pgTable(
  'tbl_workers',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id').references(() => tblUsers.id, { onDelete: 'set null' }),
    displayName: varchar('display_name', { length: 160 }).notNull(),
    bio: text('bio'),
    status: varchar('status', { length: 40 }).default('active').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex('tbl_workers_user_id_unique').on(table.userId),
    index('tbl_workers_status_idx').on(table.status),
  ],
);

export type TblWorker = typeof tblWorkers.$inferSelect;
export type NewTblWorker = typeof tblWorkers.$inferInsert;
