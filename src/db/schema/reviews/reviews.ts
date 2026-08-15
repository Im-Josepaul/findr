import {
  check,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';
import { bookings } from '../bookings/bookings';
import { users } from '../users/users';
import { labours } from '../labours/labours';

export const reviews = pgTable(
  'reviews',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    bookingId: uuid('booking_id')
      .notNull()
      .references(() => bookings.id, { onDelete: 'cascade' }),

    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),

    labourId: uuid('labour_id')
      .notNull()
      .references(() => labours.id, { onDelete: 'cascade' }),

    rating: integer('rating').notNull(),
    comment: text('comment'),

    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex('reviews_booking_id_unique').on(table.bookingId),
    index('reviews_user_id_idx').on(table.userId),
    index('reviews_labour_id_idx').on(table.labourId),
    check('reviews_rating_range', sql`${table.rating} >= 1 AND ${table.rating} <= 5`),
  ],
);

export type Review = typeof reviews.$inferSelect;
export type NewReview = typeof reviews.$inferInsert;
