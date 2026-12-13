import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { findById } from "@/src/lib/db/users";
import { redirect } from "next/navigation";

// Формирует ключ из SESSION_SECRET для подписи JWT
function signingKey() {
  const value = process.env.SESSION_SECRET;
  const key = new TextEncoder().encode(value);
  if (key.byteLength < 32) throw new Error("Ключ сессии не настроен");
  return key;
}

//Создаёт подписанный JWT-токен сессии
export async function createSession(userId: string) {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(signingKey());
}

// Проверяет и расшифровывает JWT
export async function readSession(token: string) {
  const key = signingKey();
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
      requiredClaims: ["sub", "exp"],
    });
    return payload.sub ? { userId: payload.sub } : null;
  } catch {
    return null;
  }
}

// Достаёт токен из cookie session, проверяет его и возвращает пользователя из БД
export async function getCurrentUser() {
  const token = (await cookies()).get("session")?.value;
  if (!token) return null;

  const session = await readSession(token);
  if (!session) return null;

  const userId = Number(session.userId);
  if (!Number.isSafeInteger(userId) || userId <= 0) return null;

  return findById(userId);
}

// Записывает токен в httpOnly-cookie session
export async function setSessionCookie(token: string) {
  const store = await cookies();
  store.set("session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

// Гарантирует наличие валидной сессии (или редирект)
export async function getSession() {
  const token = (await cookies()).get("session")?.value;
  if (!token) redirect("/login");

  const session = await readSession(token);
  if (!session) redirect("/login");

  const userId = Number(session.userId);

  return { userId };
}

// Возвращает текущего пользователя из БД (или редирект)
export async function requireUser() {
  const session = await getSession();
  const user = await findById(session.userId);

  if (!user) redirect("/login");

  return user;
}

// Проверка роли (или редирект)
export async function requireRole(role: string) {
  const user = await requireUser();
  if (user.role !== role) redirect("/login"); 
  return user;
}

