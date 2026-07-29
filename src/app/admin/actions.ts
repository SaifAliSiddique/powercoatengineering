"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import db from "@/lib/db";
import { createSession, destroySession, getAdmin, hasAdmin } from "@/lib/auth";

export type ActionState = { error?: string; success?: string };
const value = (form: FormData, key: string) => String(form.get(key) || "").trim();

export async function setupAdmin(_: ActionState, form: FormData): Promise<ActionState> {
  if (hasAdmin()) return { error: "Admin account already exists." };
  const name = value(form, "name"), email = value(form, "email").toLowerCase(), password = value(form, "password");
  if (name.length < 2 || !email.includes("@") || password.length < 8) return { error: "Enter a valid name, email and password of at least 8 characters." };
  const result = db.prepare("INSERT INTO admins (name, email, password_hash) VALUES (?, ?, ?)").run(name, email, await bcrypt.hash(password, 12));
  await createSession(Number(result.lastInsertRowid));
  redirect("/admin");
}

export async function loginAdmin(_: ActionState, form: FormData): Promise<ActionState> {
  const email = value(form, "email").toLowerCase(), password = value(form, "password");
  const admin = db.prepare("SELECT id, password_hash FROM admins WHERE email = ?").get(email) as { id: number; password_hash: string } | undefined;
  if (!admin || !(await bcrypt.compare(password, admin.password_hash))) return { error: "Email or password is incorrect." };
  await createSession(admin.id);
  redirect("/admin");
}

export async function logoutAdmin() {
  await destroySession();
  redirect("/admin/login");
}

export async function updateProfile(_: ActionState, form: FormData): Promise<ActionState> {
  const admin = await getAdmin();
  if (!admin) return { error: "Session expired." };
  const name = value(form, "name"), email = value(form, "email").toLowerCase();
  if (name.length < 2 || !email.includes("@")) return { error: "Enter valid profile details." };
  try { db.prepare("UPDATE admins SET name = ?, email = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?").run(name, email, admin.id); }
  catch { return { error: "This email is already in use." }; }
  revalidatePath("/admin/settings");
  return { success: "Profile updated successfully." };
}

export async function changePassword(_: ActionState, form: FormData): Promise<ActionState> {
  const admin = await getAdmin();
  if (!admin) return { error: "Session expired." };
  const current = value(form, "currentPassword"), next = value(form, "newPassword"), confirm = value(form, "confirmPassword");
  if (next.length < 8) return { error: "New password must contain at least 8 characters." };
  if (next !== confirm) return { error: "New passwords do not match." };
  const row = db.prepare("SELECT password_hash FROM admins WHERE id = ?").get(admin.id) as { password_hash: string };
  if (!(await bcrypt.compare(current, row.password_hash))) return { error: "Current password is incorrect." };
  db.prepare("UPDATE admins SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?").run(await bcrypt.hash(next, 12), admin.id);
  db.prepare("DELETE FROM sessions WHERE admin_id = ?").run(admin.id);
  await createSession(admin.id);
  return { success: "Password changed successfully." };
}

export async function saveReview(_: ActionState, form: FormData): Promise<ActionState> {
  if (!(await getAdmin())) return { error: "Session expired." };
  const id = Number(value(form, "id") || 0), author = value(form, "author"), role = value(form, "role"), company = value(form, "company"), content = value(form, "content");
  const rating = Math.min(5, Math.max(1, Number(value(form, "rating") || 5)));
  const published = form.get("isPublished") ? 1 : 0;
  if (author.length < 2 || content.length < 10) return { error: "Reviewer name and a meaningful review are required." };
  if (id) db.prepare("UPDATE reviews SET author=?, role=?, company=?, rating=?, content=?, is_published=?, updated_at=CURRENT_TIMESTAMP WHERE id=?").run(author, role, company, rating, content, published, id);
  else db.prepare("INSERT INTO reviews (author, role, company, rating, content, is_published) VALUES (?, ?, ?, ?, ?, ?)").run(author, role, company, rating, content, published);
  revalidatePath("/admin/reviews"); revalidatePath("/");
  return { success: id ? "Review updated." : "Review published." };
}

export async function deleteReview(form: FormData) {
  if (!(await getAdmin())) return;
  db.prepare("DELETE FROM reviews WHERE id = ?").run(Number(value(form, "id")));
  revalidatePath("/admin/reviews"); revalidatePath("/");
}

export async function updateSubmissionStatus(form: FormData) {
  if (!(await getAdmin())) return;
  const allowed = ["new", "contacted", "quoted", "closed"];
  const status = value(form, "status");
  if (allowed.includes(status)) db.prepare("UPDATE submissions SET status = ? WHERE id = ?").run(status, Number(value(form, "id")));
  revalidatePath("/admin/submissions"); revalidatePath("/admin");
}
