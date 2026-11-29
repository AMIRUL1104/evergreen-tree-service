import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHash, createHmac, timingSafeEqual } from "crypto";

const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 8; // 8 hours

const sha = (v) => createHash("sha256").update(String(v)).digest();

function sessionToken() {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return null;
  return createHmac("sha256", pw).update("admin-session-v1").digest("hex");
}

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function verifyPassword(input) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return false;
  return timingSafeEqual(sha(input), sha(pw)); // equal-length digests, constant time
}

export async function createSession() {
  const store = await cookies();
  store.set(COOKIE, sessionToken(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  const store = await cookies();
  store.delete(COOKIE);
}

export async function isAdmin() {
  const expected = sessionToken();
  if (!expected) return false;
  const store = await cookies();
  const got = store.get(COOKIE)?.value;
  if (!got) return false;
  return timingSafeEqual(sha(got), sha(expected));
}

/** Call at the top of EVERY admin server action. */
export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Unauthorized");
}

/** Call at the top of every protected admin PAGE. */
export async function assertAdminPage() {
  if (!(await isAdmin())) redirect("/admin");
}
