import {index, pgTable, text, timestamp, uuid, varchar} from 'drizzle-orm/pg-core';

import { tblUsers } from '../users/tblUsers';
import { tblAuthCodes } from './tblAuthCodes';

export const tblUserSessions = pgTable(
  'tbl_user_sessions',
  {
    sessionId: uuid('session_id')
      .defaultRandom()
      .primaryKey(),

    userId: uuid('user_id')
      .notNull()
      .references(() => tblUsers.id, {
        onDelete: 'cascade',
      }),

    authCodeId: uuid('auth_code_id')
      .references(() => tblAuthCodes.id, {
        onDelete: 'set null',
      }),

    refreshTokenHash: text('refresh_token_hash')
      .notNull(),

    accessTokenJti: varchar('access_token_jti', {
      length: 100,
    }),

    refreshTokenJti: varchar('refresh_token_jti', {
      length: 100,
    }),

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
    index('tbl_user_sessions_user_idx').on(table.userId),
    index('tbl_user_sessions_auth_code_idx').on(table.authCodeId),
  ],
);

export type GetTblUserSession = typeof tblUserSessions.$inferSelect;
export type InsertTblUserSession = typeof tblUserSessions.$inferInsert;