import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";

const TEST_DB = path.resolve("data/test-permissions.db");
process.env.DATABASE_FILE = TEST_DB;

if (fs.existsSync(TEST_DB)) fs.rmSync(TEST_DB);

let db: any;
let shelters: any, pets: any, users: any, adoption_applications: any;
let getAdoptionApplications: any, updateAdoptionApplication: any;
let updatePet: any, deletePet: any, getPetById: any;
let findById: any, updateUser: any;

let shelterA: any, shelterB: any, userA: any, petB: any;

test("setup", async () => {
    ({ db } = await import("../index"));
    const { migrate } = await import("drizzle-orm/better-sqlite3/migrator");
    migrate(db, { migrationsFolder: "drizzle" });

    ({ shelters, pets, users, adoption_applications } = await import("../schema"));
    ({ getAdoptionApplications, updateAdoptionApplication } = await import("../bids"));
    ({ updatePet, deletePet, getPetById } = await import("../pets"));
    ({ findById, updateUser } = await import("../users"));

    [shelterA, shelterB] = db.insert(shelters).values([
        { slug: "a", name: "A", city: "M", address: "1", phone: "1", email: "a@a.a" },
        { slug: "b", name: "B", city: "M", address: "2", phone: "2", email: "b@b.b" },
    ]).returning().all();

    [userA] = db.insert(users).values([
        { email: "a@a.a", display_name: "A", password_hash: "x", role: "shelter", shelter_id: shelterA.id },
        { email: "b@b.b", display_name: "B", password_hash: "x", role: "shelter", shelter_id: shelterB.id },
    ]).returning().all();

    [petB] = db.insert(pets).values({ shelter_id: shelterB.id, name: "B-pet", species: "cat", status: "available" }).returning().all();
    db.insert(adoption_applications).values({ pet_id: petB.id, shelter_id: shelterB.id, name: "N", email: "n@n.n", phone: "1" }).run();
});

test("Приют A не читает заявки приюта B", () => {
    assert.equal(getAdoptionApplications(shelterA.id).length, 0);
    assert.equal(getAdoptionApplications(shelterB.id).length, 1);
});

test("Приют A не меняет статус заявки приюта B", () => {
    const app = getAdoptionApplications(shelterB.id)[0];
    assert.throws(() => updateAdoptionApplication(shelterA.id, app.id, "approved"));
});

test("Отозванные права: смена роли в БД видна через findById", async () => {
    await updateUser(userA.id, { role: "volunteer" });
    assert.equal((await findById(userA.id))?.role, "volunteer");
});

test("Приют A не удаляет питомца приюта B", () => {
    assert.throws(() => deletePet(petB.id, shelterA.id));
    assert.ok(getPetById(petB.id));
});