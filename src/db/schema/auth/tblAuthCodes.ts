import { index, pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';
import { tblUsers } from '../users/tblUsers';

export const tblAuthCodes = pgTable(
  'tbl_auth_codes',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => tblUsers.id, { onDelete: 'cascade' }),
    codeHash: text('code_hash').notNull(),
    purpose: varchar('purpose', { length: 40 }).notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    consumedAt: timestamp('consumed_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index('tbl_auth_codes_user_id_idx').on(table.userId)],
);

export type getTblAuthCode = typeof tblAuthCodes.$inferSelect;
export type insertTblAuthCode = typeof tblAuthCodes.$inferInsert;
