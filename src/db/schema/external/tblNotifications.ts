import { boolean, index, jsonb, pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';
import { tblUsers } from '../users/tblUsers';

export const tblNotifications = pgTable(
  'tbl_notifications',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => tblUsers.id, { onDelete: 'cascade' }),
    type: varchar('type', { length: 80 }).notNull(),
    title: varchar('title', { length: 180 }).notNull(),
    body: text('body'),
    metadata: jsonb('metadata'),
    isRead: boolean('is_read').default(false).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('tbl_notifications_user_id_idx').on(table.userId),
    index('tbl_notifications_is_read_idx').on(table.isRead),
  ],
);

export type TblNotification = typeof tblNotifications.$inferSelect;
export type NewTblNotification = typeof tblNotifications.$inferInsert;
