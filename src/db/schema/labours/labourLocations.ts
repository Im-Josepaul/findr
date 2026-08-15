import {
  index,
  numeric,
  pgTable,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { labours } from './labours';

export const labourLocations = pgTable(
  'labour_locations',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    labourId: uuid('labour_id')
      .notNull()
      .references(() => labours.id, { onDelete: 'cascade' }),

    addressLine: varchar('address_line', { length: 255 }),
    city: varchar('city', { length: 120 }),
    state: varchar('state', { length: 120 }),
    country: varchar('country', { length: 120 }),
    postalCode: varchar('postal_code', { length: 30 }),

    latitude: numeric('latitude', { precision: 10, scale: 7 }),
    longitude: numeric('longitude', { precision: 10, scale: 7 }),
    serviceRadiusKm: numeric('service_radius_km', { precision: 5, scale: 2 })
      .default('10')
      .notNull(),

    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('labour_locations_labour_id_idx').on(table.labourId),
    index('labour_locations_lat_lng_idx').on(table.latitude, table.longitude),
  ],
);

export type LabourLocation = typeof labourLocations.$inferSelect;
export type NewLabourLocation = typeof labourLocations.$inferInsert;
