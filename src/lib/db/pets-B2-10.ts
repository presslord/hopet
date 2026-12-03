import { db } from './index';
import { pets } from './schema';
import { eq, sql } from 'drizzle-orm';

//create 
export async function createPet(data: typeof pets.$inferInsert) {
  const [newPet] = await db.insert(pets).values(data).returning();
  return newPet;
}

//update
export async function updatePet(id: number, data: Partial <typeof pets.$inferInsert>) {
  const [updated] = await db.update(pets).set(data).where(eq(pets.id, id)).returning();
  return updated;
}

