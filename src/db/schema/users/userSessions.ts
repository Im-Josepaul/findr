import {index, pgTable, text, timestamp, uuid, varchar} from 'drizzle-orm/pg-core';

import { users } from './users';
import { authCodes } from '../auth/authCodes';

export const userSessions = pgTable(
  'user_sessions',
  {
    sessionId: uuid('id')
      .defaultRandom()
      .primaryKey(),

    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, {
        onDelete: 'cascade',
      }),

    authCodeId: uuid('auth_code_id')
      .references(() => authCodes.id, {
        onDelete: 'set null',
      }),

    refreshTokenHash: text('refresh_token_hash')
      .notNull(),

    expiresAt: timestamp('expires_at', {
      withTimezone: true,
    }).notNull(),

    revokedAt: timestamp('revoked_at', {
      withTimezone: true,
    }),

    createdAt: timestamp('created_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),

    lastUsedAt: timestamp('last_used_at', {
      withTimezone: true,
    }),
  },
  (table) => [
    index('user_sessions_user_idx').on(table.userId),
    index('user_sessions_auth_code_idx').on(table.authCodeId),
  ],
);

export type GetUserSession = typeof userSessions.$inferSelect;
export type InsertUserSession = typeof userSessions.$inferInsert;