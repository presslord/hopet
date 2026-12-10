import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { findById } from "@/src/lib/db/users";

function signingKey() {
  const value = process.env.SESSION_SECRET;
  const key = new TextEncoder().encode(value);
  if (key.byteLength < 32) throw new Error("Ключ сессии не настроен");
  return key;
}

export async function createSession(userId: string) {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(signingKey());
}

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

export async function getCurrentUser() {
  const token = (await cookies()).get("session")?.value;
  if (!token) return null;

  const session = await readSession(token);
  if (!session) return null;

  const userId = Number(session.userId);
  if (!Number.isSafeInteger(userId) || userId <= 0) return null;

  return findById(userId);
}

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