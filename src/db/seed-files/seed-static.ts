import { dbInstance } from './index';
import { categories, subCategories } from '@db/schema/index';

export async function seedCategories(dbService: dbInstance) {
  const db = dbService;

  await db
    .insert(categories)
    .values([
      { name: 'Electrician', slug: 'ELEC' },
      { name: 'Plumber', slug: 'PLU' },
      { name: 'Painter', slug: 'PAINT' },
      { name: 'Driver', slug: 'DRI' },
      { name: 'Cleaner', slug: 'CLE' },
      { name: 'Other Services', slug: 'OTH' },
    ])
    .onConflictDoNothing();
}

export async function seedSubCategories(dbService: dbInstance) {
  const db = dbService;

  const [category1] = await db
    .select({ id: categories.id })
    .from(categories)
    .limit(1);

  if (category1) {
    await db
      .insert(subCategories)
      .values([
        {
          categoryId: category1.id,
          title: 'Fan Repair',
          description: 'Inspects issues related to any kind of fan.',
        },
        {
          categoryId: category1.id,
          title: 'Wiring Repair',
          description: 'Handles electrical wiring faults.',
        },
        {
          categoryId: category1.id,
          title: 'Switch and Socket Installation',
          description: 'Installs and repairs electrical switches.',
        },
      ])
      .onConflictDoNothing();
  }
}
