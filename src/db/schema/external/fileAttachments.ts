import {
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

export const fileAttachments = pgTable(
  'file_attachments',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    ownerTable: varchar('owner_table', { length: 120 }).notNull(),
    ownerId: uuid('owner_id').notNull(),
    fileName: varchar('file_name', { length: 255 }).notNull(),
    mimeType: varchar('mime_type', { length: 120 }).notNull(),
    sizeBytes: integer('size_bytes').notNull(),
    storageKey: text('storage_key').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('file_attachments_owner_idx').on(table.ownerTable, table.ownerId),
  ],
);

export type FileAttachment = typeof fileAttachments.$inferSelect;
export type NewFileAttachment = typeof fileAttachments.$inferInsert;
