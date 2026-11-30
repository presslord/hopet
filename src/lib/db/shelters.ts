import { db } from './index';
import { shelters } from './schema';
import { eq } from 'drizzle-orm';

//list 
export async function getShelters() {
  return await db.select().from(shelters);
}

//getBySlug 
export async function getShelterBySlug(slug: string) {
  const result = await db.select().from(shelters).where(eq(shelters.slug, slug)).limit(1);
  return result[0] || null;
}

//create 
export async function createShelter(data: typeof shelters.$inferInsert) {
  const [newShelter] = await db.insert(shelters).values(data).returning();
  return newShelter;
}

//update
export async function updateShelter(id: number, data: Partial<typeof shelters.$inferInsert>) {
  const [updated] = await db.update(shelters).set(data).where(eq(shelters.id, id)).returning();
  return updated;
}

//publish
//...

//stats
//вообще не имею малейшего понятие как сделать чето на ужасно непонятном. удвоить и передать другому