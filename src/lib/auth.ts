import { cookies } from "next/headers";
import { createHash, randomBytes } from "node:crypto";
import db, { type Admin } from "@/lib/db";

const COOKIE_NAME = "powercoat_admin_session";
const SESSION_DAYS = 7;

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(adminId: number) {
  const token = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + SESSION_DAYS * 86400000);
  db.prepare("DELETE FROM sessions WHERE expires_at < CURRENT_TIMESTAMP").run();
  db.prepare("INSERT INTO sessions (admin_id, token_hash, expires_at) VALUES (?, ?, ?)").run(adminId, hashToken(token), expires.toISOString());
  const store = await cookies();
  store.set(COOKIE_NAME, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", expires });
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (token) db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(token));
  store.delete(COOKIE_NAME);
}

export async function getAdmin(): Promise<Admin | null> {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;
  const admin = db.prepare(`SELECT admins.id, admins.name, admins.email, admins.created_at
    FROM sessions JOIN admins ON admins.id = sessions.admin_id
    WHERE sessions.token_hash = ? AND sessions.expires_at > CURRENT_TIMESTAMP`).get(hashToken(token)) as Admin | undefined;
  return admin || null;
}

export function hasAdmin() {
  return (db.prepare("SELECT COUNT(*) AS count FROM admins").get() as { count: number }).count > 0;
}
