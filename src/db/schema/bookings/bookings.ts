import {
  date,
  index,
  numeric,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { serviceRequests } from './serviceRequests';
import { labours } from '../labours/labours';
import { adminUsers } from '../admin/adminUsers';

export const bookings = pgTable(
  'bookings',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    serviceRequestId: uuid('service_request_id')
      .notNull()
      .references(() => serviceRequests.id, { onDelete: 'restrict' }),

    labourId: uuid('labour_id')
      .notNull()
      .references(() => labours.id, { onDelete: 'restrict' }),

    assignedBy: uuid('assigned_by').references(() => adminUsers.id, {
      onDelete: 'set null',
    }),

    quotedPrice: numeric('quoted_price', { precision: 10, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 10 }).default('INR').notNull(),

    scheduledDate: date('scheduled_date').notNull(),
    scheduledTimeSlot: varchar('scheduled_time_slot', { length: 40 }),

    status: varchar('status', { length: 40 })
      .default('awaiting_payment')
      .notNull(),

    // OTP verification for job completion
    completionOtp: varchar('completion_otp', { length: 10 }),
    otpVerifiedAt: timestamp('otp_verified_at', { withTimezone: true }),

    adminNotes: text('admin_notes'),

    completedAt: timestamp('completed_at', { withTimezone: true }),
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
    cancellationReason: text('cancellation_reason'),

    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex('bookings_service_request_id_unique').on(
      table.serviceRequestId,
    ),
    index('bookings_labour_id_idx').on(table.labourId),
    index('bookings_assigned_by_idx').on(table.assignedBy),
    index('bookings_status_idx').on(table.status),
    index('bookings_scheduled_date_idx').on(table.scheduledDate),
  ],
);

export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
