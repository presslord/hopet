"use server";

import { randomUUID } from "crypto";
import { cookies } from "next/headers";
import { z } from "zod";
import { db } from "@/src/lib/db/index";
import { hashPassword } from "@/src/lib/db/password";
import { shelters, users } from "@/src/lib/db/schema";
import { authenticateUser, createUser, findByEmail } from "@/src/lib/db/users";
import { createSession, setSessionCookie } from "@/src/lib/auth/session";
import { redirect } from "next/navigation";

type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> };

type AuthData = { redirectTo: string };

const cabinetByRole = {
  admin: "/admin",
  shelter: "/shelter",
  volunteer: "/volunteer",
} as const;

const emailField = z.string().trim().toLowerCase().pipe(z.email("Введите корректный email"));

const passwordField = z
  .string()
  .min(8, "Пароль должен быть не короче 8 символов")
  .max(72, "Пароль должен быть не длиннее 72 символов");

const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Введите пароль"),
  next: z.string().optional(),
});

const volunteerSchema = z.object({
  display_name: z.string().trim().min(2, "Укажите имя"),
  email: emailField,
  password: passwordField,
});

const shelterSchema = z.object({
  name: z.string().trim().min(2, "Укажите название приюта"),
  email: emailField,
  password: passwordField,
  city: z.string().trim().default(""),
  address: z.string().trim().default(""),
  phone: z.string().trim().default(""),
});




function validationError(error: z.ZodError): ActionResult<never> {
  return {
    ok: false,
    message: "Проверьте правильность заполнения полей",
    fieldErrors: z.flattenError(error).fieldErrors as Record<string, string[]>,
  };
}

function emailTaken(): ActionResult<never> {
  return {
    ok: false,
    message: "Проверьте правильность заполнения полей",
    fieldErrors: { email: ["Этот email уже зарегистрирован"] },
  };
}

function safeNext(value?: string) {
  if (!value || !value.startsWith("/")) return null;
  if (value.startsWith("//") || value.startsWith("/\\")) return null;
  return value;
}

async function startSession(userId: number) {
  const token = await createSession(String(userId));
  await setSessionCookie(token);
}




export async function loginAction(_prevState: ActionResult<AuthData> | null, formData: FormData): Promise<ActionResult<AuthData>> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return validationError(parsed.error);

  const { email, password, next } = parsed.data;

  try {
    const user = await authenticateUser(email, password);

    if (!user) {
      return { ok: false, message: "Неверный email или пароль" };
    }

    await startSession(user.id);
    return { ok: true, data: { redirectTo: safeNext(next) ?? cabinetByRole[user.role] } };
  } catch (error) {
    console.error(error);
    return { ok: false, message: "Не удалось выполнить вход, попробуйте позже" };
  }
}

export async function logoutAction(): Promise<void> {
  const store = await cookies();
  store.delete({ name: "session", path: "/" });

  redirect("/");
}

export async function registerVolunteerAction(_prevState: ActionResult<AuthData> | null, formData: FormData): Promise<ActionResult<AuthData>> {
  const parsed = volunteerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return validationError(parsed.error);

  const { display_name, email, password } = parsed.data;

  try {
    if (await findByEmail(email)) return emailTaken();

    const user = await createUser({ email, display_name, password, role: "volunteer" });
    if (!user) return { ok: false, message: "Не удалось создать аккаунт" };

    await startSession(user.id);
    return { ok: true, data: { redirectTo: cabinetByRole.volunteer } };
  } catch (error) {
    console.error(error);
    return { ok: false, message: "Не удалось создать аккаунт" };
  }
}

export async function registerShelterAction(_prevState: ActionResult<AuthData> | null, formData: FormData): Promise<ActionResult<AuthData>> {
  const parsed = shelterSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return validationError(parsed.error);

  const { name, email, password, city, address, phone } = parsed.data;

  try {
    if (await findByEmail(email)) return emailTaken();

    const password_hash = await hashPassword(password);

    const user = db.transaction((tx) => {
      const shelter = tx
        .insert(shelters)
        .values({ slug: `shelter-${randomUUID().slice(0, 8)}`, name, email, city, address, phone, is_published: false })
        .returning({ id: shelters.id })
        .get();

      return tx
        .insert(users)
        .values({ email, display_name: name, password_hash, role: "shelter", shelter_id: shelter.id })
        .returning({ id: users.id })
        .get();
    });

    await startSession(user.id);
    return { ok: true, data: { redirectTo: cabinetByRole.shelter } };
  } catch (error) {
    console.error(error);
    return { ok: false, message: "Не удалось зарегистрировать приют" };
  }
}
