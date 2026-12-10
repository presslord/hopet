import { shelters as sheltersTable } from "./schema/shelters";
import { pets as petsTable } from './schema/pets';
import { users as usersTable } from './schema/users';
import { users } from '@/data/users';
import { shelters } from "@/data/shelters";
import { pets } from '@/data/pets';
import { db } from ".";

async function main() {
    await db.insert(sheltersTable).values(shelters).onConflictDoNothing();
    await db.insert(petsTable).values(pets).onConflictDoNothing();
    await db.insert(usersTable).values(users).onConflictDoNothing();
}

main();