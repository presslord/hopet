import { db } from './index';
import { eq, and } from 'drizzle-orm';
import { adoption_applications, volunteer_applications } from './schema';

export async function createAdoptionApplication(data: typeof adoption_applications.$inferInsert){
    const [newAdoptionApplication] = await db.insert(adoption_applications).values(data).returning();
    return newAdoptionApplication ?? null;
}

export async function getAdoptionApplications(shelterId: number){
    return await db.select().from(adoption_applications)
    .where(eq(adoption_applications.shelter_id, shelterId));
}

export async function updateAdoptionApplication(shelterId: number, applicationId: number, status: typeof adoption_applications.$inferSelect.status){
    const [updated] = await db.update(adoption_applications).set({ status })
    .where(and(
        eq(adoption_applications.shelter_id, shelterId),
        eq(adoption_applications.id, applicationId))).returning();
    return updated ?? null;
}

export async function createVolunteerApplication(data: typeof volunteer_applications.$inferInsert){
    const [newVolunteerApplication] = await db.insert(volunteer_applications).values(data).returning();
    return newVolunteerApplication ?? null;
}

export async function getVolunteerApplications(shelterId: number){
    return await db.select().from(volunteer_applications)
    .where(eq(volunteer_applications.shelter_id, shelterId));
}

export async function updateVolunteerApplication(shelterId: number, applicationId: number, status: typeof volunteer_applications.$inferSelect.status){
    const [updated] = await db.update(volunteer_applications).set({ status })
    .where(and(
        eq(volunteer_applications.shelter_id, shelterId),
        eq(volunteer_applications.id, applicationId))).returning();
    return updated ?? null;
}