import {
  index,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { users } from '../users/users';

export const authCodes = pgTable(
  'auth_codes',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    userId: uuid('user_id').references(() => users.id, {
      onDelete: 'cascade',
    }),

    phoneNumber: varchar('phone_number', {
      length: 20,
    }).notNull(),

    purpose: varchar('purpose').notNull(),

    codeHash: text('code_hash').notNull(),

    expiresAt: timestamp('expires_at', {
      withTimezone: true,
    }).notNull(),

    verifiedAt: timestamp('verified_at', {
      withTimezone: true,
    }),

    consumedAt: timestamp('consumed_at', {
      withTimezone: true,
    }),

    createdAt: timestamp('created_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('auth_codes_phone_purpose_idx').on(table.phoneNumber, table.purpose),
    index('auth_codes_user_id_idx').on(table.userId),
  ],
);

export type GetAuthCode = typeof authCodes.$inferSelect;
export type InsertAuthCode = typeof authCodes.$inferInsert;
