import { db } from './index';
import { pets, shelters, volunteers } from './schema';
import { eq, sql } from 'drizzle-orm';

// Список всех приютов
export async function getShelters() {
  return await db.select().from(shelters);
}

// Поиск приюта по его slug(название для адресной строки)
export async function getShelterBySlug(slug: string) {
  const [result] = await db.select().from(shelters).where(eq(shelters.slug, slug));
  return result ?? null;
}

// Создание приюта
export async function createShelter(data: typeof shelters.$inferInsert) {
  const [newShelter] = await db.insert(shelters).values(data).returning();
  return newShelter ?? null;
}

// Обновление приюта 
export async function updateShelter(id: number, data: Partial<typeof shelters.$inferInsert>) {
  const [updated] = await db.update(shelters).set(data).where(eq(shelters.id, id)).returning();
  return updated ?? null;
}

// Опубликовать приют
export async function publish(id: number) {
  const [shelter] = await db.update(shelters).set({is_published: true}).where(eq(shelters.id, id)).returning();
  return shelter ?? null;
}

// Статистика приюта с количеством животных и волонтеров в приюте
export async function stats(shelterId: number) {
  const [result] = await db.select({
      petCount: sql<number>`(select count(*) from ${pets} where ${pets.shelter_id} = ${shelters.id})`,
      volunteerCount: sql<number>`(select count(*) from ${volunteers} where ${volunteers.shelter_id} = ${shelters.id})`,
    })
    .from(shelters)
    .where(eq(shelters.id, shelterId));
  return result ?? null;
}

// Получение опубликованных приютов
export async function getPublishedShelters() {
   return await db.select().from(shelters).where(eq(shelters.is_published, true));
}
