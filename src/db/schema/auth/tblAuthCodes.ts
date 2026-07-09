import {
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { tblUsers } from '../users/tblUsers';

export const authPurposeEnum = pgEnum('auth_purpose', [
  'LOGIN',
  'SIGNUP',
  'VERIFY_PHONE',
  'RESET_PASSWORD',
]);

export const tblAuthCodes = pgTable(
  'tbl_auth_codes',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    userId: uuid('user_id').references(() => tblUsers.id, {
      onDelete: 'cascade',
    }),

    phoneNumber: varchar('phone_number', {
      length: 20,
    }).notNull(),

    purpose: authPurposeEnum('purpose').notNull(),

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
    index('tbl_auth_codes_phone_purpose_idx').on(table.phoneNumber,table.purpose),
    index('tbl_auth_codes_user_id_idx').on(table.userId),
  ]
);

export type GetTblAuthCode = typeof tblAuthCodes.$inferSelect;
export type InsertTblAuthCode = typeof tblAuthCodes.$inferInsert;