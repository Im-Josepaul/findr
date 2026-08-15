import {
  boolean,
  index,
  numeric,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { users } from '../users/users';

export const labours = pgTable(
  'labours',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    userId: uuid('user_id').references(() => users.id, {
      onDelete: 'set null',
    }),

    displayName: varchar('display_name', { length: 160 }).notNull(),
    phone: varchar('phone', { length: 20 }).notNull(),
    bio: text('bio'),
    profileImageKey: text('profile_image_key'),

    isAvailable: boolean('is_available').default(true).notNull(),
    status: varchar('status', { length: 40 }).default('active').notNull(),
    avgRating: numeric('avg_rating', { precision: 3, scale: 2 }),

    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex('labours_user_id_unique').on(table.userId),
    uniqueIndex('labours_phone_unique').on(table.phone),
    index('labours_status_idx').on(table.status),
    index('labours_is_available_idx').on(table.isAvailable),
  ],
);

export type Labour = typeof labours.$inferSelect;
export type NewLabour = typeof labours.$inferInsert;
