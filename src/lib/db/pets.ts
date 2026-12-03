import { db } from './index';
import { pets, shelters } from './schema';
import { eq, and, count, desc } from 'drizzle-orm';

export interface GetPetsParams {
    species?: string;
    shelterId?: number;
    shelterSlug?: string;
    status?: 'available' | 'pending' | 'adopted' | 'archived' | 'Все';
    page?: number;
    limit?: number;
}

export async function getPets({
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
    const conditions = [];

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

    const countQuery = db
    .select({ total: count() })
    .from(pets)
    .leftJoin(shelters, eq(pets.shelter_id, shelters.id))
    .where(whereClause);

    const [countResult] = await countQuery;
    const total = countResult?.total || 0;

    const dataQuery = db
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
    .offset(offset);

    const data = await dataQuery;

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