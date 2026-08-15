import {
  date,
  index,
  integer,
  numeric,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { users } from '../users/users';
import { categories } from '../pre-set/categories';
import { subCategories } from '../pre-set/subCategories';

export const serviceRequests = pgTable(
  'service_requests',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),

    categoryId: integer('category_id')
      .notNull()
      .references(() => categories.id, { onDelete: 'restrict' }),

    subCategoryId: uuid('sub_category_id')
      .notNull()
      .references(() => subCategories.id, { onDelete: 'restrict' }),

    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),

    preferredDate: date('preferred_date'),
    preferredTimeSlot: varchar('preferred_time_slot', { length: 40 }),

    // Work location
    addressLine: varchar('address_line', { length: 255 }).notNull(),
    city: varchar('city', { length: 120 }),
    state: varchar('state', { length: 120 }),
    postalCode: varchar('postal_code', { length: 30 }),
    latitude: numeric('latitude', { precision: 10, scale: 7 }).notNull(),
    longitude: numeric('longitude', { precision: 10, scale: 7 }).notNull(),

    status: varchar('status', { length: 40 }).default('pending').notNull(),

    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('service_requests_user_id_idx').on(table.userId),
    index('service_requests_status_idx').on(table.status),
    index('service_requests_category_sub_idx').on(
      table.categoryId,
      table.subCategoryId,
    ),
    index('service_requests_lat_lng_idx').on(table.latitude, table.longitude),
  ],
);

export type ServiceRequest = typeof serviceRequests.$inferSelect;
export type NewServiceRequest = typeof serviceRequests.$inferInsert;
