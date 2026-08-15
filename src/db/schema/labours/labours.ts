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

export const labours = pgTable(
  'labours',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    name: varchar('name', { length: 160 }).notNull(),
    email: varchar('email', { length: 255 }),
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
    uniqueIndex('labours_phone_unique').on(table.phone),
    uniqueIndex('labours_email_unique').on(table.email),
    index('labours_status_idx').on(table.status),
    index('labours_is_available_idx').on(table.isAvailable),
  ],
);

export type Labour = typeof labours.$inferSelect;
export type NewLabour = typeof labours.$inferInsert;

