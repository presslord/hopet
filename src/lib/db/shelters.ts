import { db } from './index';
import { pets, shelters, volunteers } from './schema';
import { eq, sql } from 'drizzle-orm';

//list 
export async function getShelters() {
  return await db.select().from(shelters);
}

//getBySlug 
export async function getShelterBySlug(slug: string) {
  const [result] = await db.select().from(shelters).where(eq(shelters.slug, slug));
  return result ?? null;
}

//create 
export async function createShelter(data: typeof shelters.$inferInsert) {
  const [newShelter] = await db.insert(shelters).values(data).returning();
  return newShelter ?? null;
}

//update
export async function updateShelter(id: number, data: Partial<typeof shelters.$inferInsert>) {
  const [updated] = await db.update(shelters).set(data).where(eq(shelters.id, id)).returning();
  return updated ?? null;
}

//publish
export async function publish(id: number) {
  const [shelter] = await db.update(shelters).set({is_published: true}).where(eq(shelters.id, id)).returning();
  return shelter ?? null;
}

//stats
export async function stats(shelter_id: number) {
  const [result] = await db.select({petCount: sql<number>`count(distinct ${pets.id})`, volunteerCount: sql<number>`count(distinct ${volunteers.id})`})
    .from(shelters)
    .leftJoin(pets, eq(pets.shelter_id, shelter_id))
    .leftJoin(volunteers, eq(volunteers.shelter_id, shelter_id))
    .where(eq(shelters.id, shelter_id)).groupBy(shelters.id);
  return result ?? null;
}

//getPublishedShelters
export async function getPublishedShelters() {
   return await db.select().from(shelters).where(eq(shelters.is_published, true));
}

//getPublishedShelters
export async function getPublishedShelters() {
   return await db.select().from(shelters).where(eq(shelters.is_published, true));
}
