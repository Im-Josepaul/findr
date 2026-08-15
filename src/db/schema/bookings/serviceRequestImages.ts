import {
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { serviceRequests } from './serviceRequests';

export const serviceRequestImages = pgTable(
  'service_request_images',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    serviceRequestId: uuid('service_request_id')
      .notNull()
      .references(() => serviceRequests.id, { onDelete: 'cascade' }),

    storageKey: text('storage_key').notNull(),
    fileName: varchar('file_name', { length: 255 }),
    mimeType: varchar('mime_type', { length: 120 }),
    sortOrder: integer('sort_order').default(0).notNull(),

    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('service_request_images_request_id_idx').on(table.serviceRequestId),
  ],
);

export type ServiceRequestImage = typeof serviceRequestImages.$inferSelect;
export type NewServiceRequestImage = typeof serviceRequestImages.$inferInsert;
