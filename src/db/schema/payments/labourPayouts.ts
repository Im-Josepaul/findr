import {
  index,
  numeric,
  pgTable,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { bookings } from '../bookings/bookings';
import { labours } from '../labours/labours';
import { adminUsers } from '../admin/adminUsers';

export const labourPayouts = pgTable(
  'labour_payouts',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    bookingId: uuid('booking_id')
      .notNull()
      .references(() => bookings.id, { onDelete: 'restrict' }),

    labourId: uuid('labour_id')
      .notNull()
      .references(() => labours.id, { onDelete: 'restrict' }),

    amount: numeric('amount', { precision: 10, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 10 }).default('INR').notNull(),
    method: varchar('method', { length: 40 }),
    reference: varchar('reference', { length: 255 }),

    status: varchar('status', { length: 40 }).default('pending').notNull(),
    processedAt: timestamp('processed_at', { withTimezone: true }),
    processedBy: uuid('processed_by').references(() => adminUsers.id, {
      onDelete: 'set null',
    }),

    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('labour_payouts_booking_id_idx').on(table.bookingId),
    index('labour_payouts_labour_id_idx').on(table.labourId),
    index('labour_payouts_status_idx').on(table.status),
  ],
);

export type LabourPayout = typeof labourPayouts.$inferSelect;
export type NewLabourPayout = typeof labourPayouts.$inferInsert;
