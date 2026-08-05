import { dbInstance } from './index';
import { 
  tblCategories,
  tblListings
} from '@db/schema/index';


export async function seedCategories(dbService: dbInstance) {
  const db = dbService;

    await db.insert(tblCategories).values([
      { name:"Electrician", slug:"ELEC" },
      { name:"Plumber", slug:"PLU" },
      { name:"Painter", slug:"PAINT" },
      { name:"Driver", slug:"DRI" },
      { name:"Cleaner", slug:"CLE" },
      { name:"Other Services", slug:"OTH" }
    ]);
}

export async function seedListings(dbService: dbInstance) {
  const db = dbService;

    await db.insert(tblListings).values([
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 1,
      title: "Fan Repair",
      description: "Inspects issues related to any kind of fan."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 1,
      title: "Wiring Repair",
      description: "Handles electrical wiring faults and repairs for homes and offices."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 1,
      title: "Switch and Socket Installation",
      description: "Installs and repairs electrical switches, sockets, and fittings."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 2,
      title: "Pipe Leakage Repair",
      description: "Fixes leaking pipes and damaged plumbing connections."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 2,
      title: "Tap and Faucet Repair",
      description: "Repairs leaking taps, faucets, and water fixtures."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 2,
      title: "Bathroom Plumbing",
      description: "Provides installation and repair services for bathroom plumbing systems."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 3,
      title: "House Painting",
      description: "Provides interior and exterior painting services for homes."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 3,
      title: "Wall Texture Painting",
      description: "Creates decorative wall textures and premium paint finishes."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 3,
      title: "Furniture Painting",
      description: "Restores and paints wooden and metal furniture."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 4,
      title: "Personal Driver Service",
      description: "Provides reliable personal driving services for daily travel."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 4,
      title: "Delivery Driver",
      description: "Handles local delivery and transportation services."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 4,
      title: "Long Distance Driving",
      description: "Provides experienced drivers for long-distance journeys."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 5,
      title: "Home Cleaning",
      description: "Provides complete cleaning services for residential properties."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 5,
      title: "Office Cleaning",
      description: "Handles professional cleaning services for offices and workplaces."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 5,
      title: "Deep Cleaning",
      description: "Provides detailed deep cleaning for kitchens, bathrooms, and rooms."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 6,
      title: "Appliance Repair",
      description: "Repairs common household appliances and equipment."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 6,
      title: "Furniture Assembly",
      description: "Assembles and installs different types of furniture."
    },
    {
      ownerUserId: "0fa1bfc9-fa5f-4021-abfc-a29d07f9cb0a",
      categoryId: 6,
      title: "General Maintenance",
      description: "Provides various home maintenance and repair services."
    }
  ]);
}