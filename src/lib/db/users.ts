import { db } from './index';
import { eq } from 'drizzle-orm';
import { users } from './schema';
import { hashPassword, verifyPassword } from './password';

const publicUserColumns = {
  id: users.id,
  email: users.email,
  display_name: users.display_name,
  role: users.role,
  shelter_id: users.shelter_id,
  created_at: users.created_at,
};

type NewUserInput = {
  email: string;
  password: string;
  display_name: string;
  role: 'admin' | 'volunteer' | 'shelter';
  shelter_id?: number | null;
};

// Создание нового пользователя
export async function createUser(data: NewUserInput) {
    const email = data.email.trim().toLowerCase();
    const password_hash = await hashPassword(data.password);

    const [newUser] = await db.insert(users)
    .values({
      email,
      password_hash,
      display_name: data.display_name.trim(),
      role: data.role,
      shelter_id: data.shelter_id ?? null,})
    .returning(publicUserColumns);

    return newUser ?? null;
}

// аутентификация пользователя (проверка пароля)
export async function authenticateUser(email: string, password: string) {
  const user = await findByEmail(email);
  if (!user) return null;

  const isValid = await verifyPassword(password, user.password_hash);
  if (!isValid) return null;

  return {
    id: user.id,
    email: user.email,
    display_name: user.display_name,
    role: user.role,
    shelter_id: user.shelter_id,
    created_at: user.created_at,
  };
}

// Обновление пользователя
export async function updateUser(id: number, data: Partial<typeof users.$inferInsert>) {
  const [updated] = await db.update(users).set(data).where(eq(users.id, id)).returning();
  return updated ?? null;
}

// Поиск пользователя по email
export async function findByEmail(email: string) {
    const [result] = await db.select().from(users).where(eq(users.email, email));
    return result ?? null;
}

// Поиск пользователя по id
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