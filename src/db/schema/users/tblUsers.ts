import {
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

export const tblUsers = pgTable(
  'tbl_users',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 160 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    phone: varchar('phone', { length: 20 }),
    passwordHash: text('password_hash').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex('tbl_users_email_unique').on(table.email),
    uniqueIndex('tbl_users_phone_unique').on(table.phone),
  ],
);

export type TblUser = typeof tblUsers.$inferSelect;
export type NewTblUser = typeof tblUsers.$inferInsert;
