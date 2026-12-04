import { db } from './index';
import { pets, shelters, pet_media } from './schema';
import { eq } from 'drizzle-orm';

export async function getPetById(id: number) {
    const [result] = await db.select({ pet: pets, shelter: shelters })
    .from(pets)
    .leftJoin(shelters, eq(pets.shelter_id, shelters.id))
    .where(eq(pets.id, id));

    if (!result) return null;

    const media = await db.select()
    .from(pet_media)
    .where(eq(pet_media.pet_id, id))
    .orderBy(pet_media.sort_order);

    return { ...result.pet, shelter: result.shelter, media };
}