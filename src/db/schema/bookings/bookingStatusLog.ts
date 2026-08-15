import {
  index,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { bookings } from './bookings';

export const bookingStatusLog = pgTable(
  'booking_status_log',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    bookingId: uuid('booking_id')
      .notNull()
      .references(() => bookings.id, { onDelete: 'cascade' }),

    fromStatus: varchar('from_status', { length: 40 }),
    toStatus: varchar('to_status', { length: 40 }).notNull(),

    changedBy: uuid('changed_by'),
    changedByRole: varchar('changed_by_role', { length: 20 }),
    note: text('note'),

    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('booking_status_log_booking_id_idx').on(table.bookingId),
    index('booking_status_log_created_at_idx').on(table.createdAt),
  ],
);

export type BookingStatusLog = typeof bookingStatusLog.$inferSelect;
export type NewBookingStatusLog = typeof bookingStatusLog.$inferInsert;
