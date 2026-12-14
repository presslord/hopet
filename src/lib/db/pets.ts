import { getAdoptionApplicationsByPetId } from './bids';
import { db } from './index';
import { pets, shelters, pet_media } from './schema';
import { eq, and, count, desc } from 'drizzle-orm';

export interface GetPetsParams {
    species?: string;
    shelterId?: number;
    shelterSlug?: string;
    status?: 'available' | 'pending' | 'adopted' | 'archived' | 'Все';
    page?: number;
    limit?: number;
}

// Создение питомца
export function createPet(data: typeof pets.$inferInsert) {
  const newPet = db.insert(pets).values(data).returning().get();
  return newPet;
}

// Обновление 
export function updatePet(id: number, shelterId: number, data: Partial <typeof pets.$inferInsert>) {
  const updated = db.update(pets).set(data).where(and(eq(pets.id, id), eq(pets.shelter_id, shelterId))).returning().get();
  return updated ?? null;
}

// Удаление 
export function deletePet(id: number, shelterId: number) {
    const pet = db.select({id: pets.id, status:pets.status})
    .from(pets)
    .where(and(eq(pets.id, id), eq(pets.shelter_id, shelterId)))
    .get(); 
    if (!pet) throw new Error("Pet not found");

    const applications = getAdoptionApplicationsByPetId(id);
    
    if (applications.length > 0) {
        const archived = db.update(pets).set({ status: "archived" }).where(and(eq(pets.id, id), eq(pets.shelter_id, shelterId))).returning().get();
        return archived;
    }
    const deleted = db.delete(pets).where(and(eq(pets.id, id), eq(pets.shelter_id, shelterId))).returning().get();
    return deleted;
}

// Получение питомца по id с его фотками
export function getPetById(id: number) {
    const result = db.select({ pet: pets, shelter: shelters })
    .from(pets)
    .leftJoin(shelters, eq(pets.shelter_id, shelters.id))
    .where(eq(pets.id, id))
    .get();

    if (!result) return null;

    const media = db.select()
    .from(pet_media)
    .where(eq(pet_media.pet_id, id))
    .orderBy(pet_media.sort_order)
    .all();

    return { ...result.pet, shelter: result.shelter, media };
}

// Получение питомцев с фильтрами
export function getPets({
    species,
    shelterId,
    shelterSlug,
    status,
    page = 1,
    limit = 10,
}: GetPetsParams) {
    page = Number.isFinite(page) ? Math.max(1, Math.floor(page)) : 1;
    limit = Number.isFinite(limit) ? Math.min(Math.max(1, Math.floor(limit)), 100) : 10;

    const offset = (page - 1) * limit;
    const conditions: any[] = [];

    if (species && species !== 'Все') {
        const speciesValue = species === 'Кошки' ? 'cat' : species === 'Собаки' ? 'dog' : species;
        conditions.push(eq(pets.species, speciesValue));
    }

    if (status && status !== 'Все') {
        conditions.push(eq(pets.status, status));
    }

    if (shelterId) {
        conditions.push(eq(pets.shelter_id, shelterId));
    } else if (shelterSlug && shelterSlug !== 'Все') {
        conditions.push(eq(shelters.slug, shelterSlug));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const countResult = db
        .select({ total: count() })
        .from(pets)
        .leftJoin(shelters, eq(pets.shelter_id, shelters.id))
        .where(whereClause)
        .get();

    const total = countResult?.total || 0;

    const data = db
        .select({
            pet: pets,
            shelterName: shelters.name,
            shelterSlug: shelters.slug,
        })
        .from(pets)
        .leftJoin(shelters, eq(pets.shelter_id, shelters.id))
        .where(whereClause)
        .orderBy(desc(pets.created_at), desc(pets.id))
        .limit(limit)
        .offset(offset)
        .all();

    return {
        data,
        meta: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
}
