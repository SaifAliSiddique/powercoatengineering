"use client";

import { useActionState } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";
import type { ActionState } from "@/app/admin/actions";

export function AdminAuthForm({ action, setup = false }: { action: (state: ActionState, form: FormData) => Promise<ActionState>; setup?: boolean }) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form action={formAction} className="admin-auth-form">
      {setup && <label><span>Full name</span><input name="name" required autoComplete="name" placeholder="Your name" /></label>}
      <label><span>Email address</span><input name="email" type="email" required autoComplete="email" placeholder="admin@powercoat.com" /></label>
      <label><span>Password</span><input name="password" type="password" required minLength={8} autoComplete={setup ? "new-password" : "current-password"} placeholder="Minimum 8 characters" /></label>
      {state.error && <p className="admin-form-error">{state.error}</p>}
      <button disabled={pending} className="admin-primary-button"><LockKeyhole />{pending ? "Please wait..." : setup ? "Create admin account" : "Sign in securely"}<ArrowRight /></button>
    </form>
  );
}
