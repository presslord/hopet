import { db } from './index';
import { eq, and } from 'drizzle-orm';
import { adoption_applications, volunteer_applications, pets } from './schema';

export function createAdoptionApplication(data: typeof adoption_applications.$inferInsert){
    return db.transaction((tx) => {
        const pet = tx
            .select({ id: pets.id, status: pets.status })
            .from(pets)
            .where(eq(pets.id, data.pet_id))
            .get();
        if (!pet) throw new Error("Pet not found");

        if (pet.status === "archived" || pet.status === "adopted") {
            throw new Error(`Pet status is ${pet.status}`);
        }    
        const newAdoptionApplication = tx
        .insert(adoption_applications)
        .values(data)
        .returning()
        .get();

        tx.update(pets)
        .set({status: "pending"})
        .where(eq(pets.id, data.pet_id))
        .run();
        
        return newAdoptionApplication;
    });
}

export function getAdoptionApplications(shelterId: number){
    return db.select().from(adoption_applications)
    .where(eq(adoption_applications.shelter_id, shelterId)).all();
}

export function getAdoptionApplicationsByPetId(petId: number) {
    return db.select({ id: adoption_applications.id })
        .from(adoption_applications)
        .where(eq(adoption_applications.pet_id, petId))
        .all();
}

export function updateAdoptionApplication(
    shelterId: number,
    applicationId: number,
    status: typeof adoption_applications.$inferSelect.status){
        const updated =  db.update(adoption_applications).set({ status })
            .where(and(
                eq(adoption_applications.shelter_id, shelterId),
                eq(adoption_applications.id, applicationId)))
            .returning()
            .get();
        if(!updated) throw new Error("Failed to update application");
    return updated;
}

export function createVolunteerApplication(data: typeof volunteer_applications.$inferInsert){
    const newVolunteerApplication =  db.insert(volunteer_applications).values(data).returning().get();
    return newVolunteerApplication;
}

export function getVolunteerApplications(shelterId: number){
    return db.select().from(volunteer_applications)
    .where(eq(volunteer_applications.shelter_id, shelterId))
    .all();
}

export function updateVolunteerApplication(shelterId: number, applicationId: number, status: typeof volunteer_applications.$inferSelect.status){
    const updated = db.update(volunteer_applications).set({ status })
        .where(and(
            eq(volunteer_applications.shelter_id, shelterId),
            eq(volunteer_applications.id, applicationId)))
        .returning()
        .get();

    if(!updated) throw new Error("Failed to update application");

    return updated;
}