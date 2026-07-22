// src/db/seed.ts
import { DrizzleService } from "@db/drizzle.service";
import { tblCategories } from '@db/schema/index';

async function main() {
  const drizzleService = new DrizzleService();
  const { db } = drizzleService;

  try {
    await db.insert(tblCategories).values([
      { name:"Electrician", slug:"ELEC" },
      { name:"Plumber", slug:"PLU" },
      { name:"Painter", slug:"PAINT" },
      { name:"Driver", slug:"DRI" },
      { name:"Cleaner", slug:"CLE" },
      { name:"Other Services", slug:"OTH" }
    ]);
    console.log("Seeding completed successfully.");
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exitCode = 1;
  } finally {
    await drizzleService.onModuleDestroy();
  }
}

main();