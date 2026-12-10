import { db } from './index';
import { eq } from 'drizzle-orm';
import { users } from './schema';

export async function createUser(data: typeof users.$inferInsert) {
    const [newUser] = await db.insert(users).values(data).returning();
    return newUser ?? null;
}

export async function updateUser(id: number, data: Partial<typeof users.$inferInsert>) {
  const [updated] = await db.update(users).set(data).where(eq(users.id, id)).returning();
  return updated ?? null;
}

export async function findByEmail(email: string) {
    const [result] = await db.select().from(users).where(eq(users.email, email));
    return result ?? null;
}

export async function findById(id: number) {
  const [user] = await db
    .select({
      id: users.id,
      email: users.email,
      displayName: users.display_name,
      role: users.role,
      shelterId: users.shelter_id,
    })
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  return user ?? null;
}