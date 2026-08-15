import {
  index,
  pgTable,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';
import { subCategories } from '../pre-set/subCategories';
import { labours } from './labours';

export const labourSubCategories = pgTable(
  'labour_sub_categories',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    labourId: uuid('labour_id')
      .notNull()
      .references(() => labours.id, { onDelete: 'cascade' }),

    subCategoryId: uuid('sub_category_id')
      .notNull()
      .references(() => subCategories.id, { onDelete: 'cascade' }),

    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex('labour_sub_categories_labour_sub_category_unique').on(
      table.labourId,
      table.subCategoryId,
    ),
    index('labour_sub_categories_labour_id_idx').on(table.labourId),
    index('labour_sub_categories_sub_category_id_idx').on(table.subCategoryId),
  ],
);

export type LabourSubCategory = typeof labourSubCategories.$inferSelect;
export type NewLabourSubCategory = typeof labourSubCategories.$inferInsert;
