"use client";
import { useActionState } from "react";
import { KeyRound, Save } from "lucide-react";
import { changePassword, updateProfile } from "@/app/admin/actions";
import type { Admin } from "@/lib/db";

export function ProfileForm({ admin }: { admin: Admin }) {
  const [state, action, pending] = useActionState(updateProfile, {});
  return <form action={action} className="admin-settings-form"><label><span>Full name</span><input name="name" defaultValue={admin.name} required /></label><label><span>Email address</span><input name="email" type="email" defaultValue={admin.email} required /></label>{state.error&&<p className="admin-form-error">{state.error}</p>}{state.success&&<p className="admin-form-success">{state.success}</p>}<button className="admin-primary-button" disabled={pending}><Save />{pending?"Saving...":"Save profile"}</button></form>;
}
export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, {});
  return <form action={action} className="admin-settings-form"><label><span>Current password</span><input name="currentPassword" type="password" required autoComplete="current-password" /></label><label><span>New password</span><input name="newPassword" type="password" required minLength={8} autoComplete="new-password" /></label><label><span>Confirm new password</span><input name="confirmPassword" type="password" required minLength={8} autoComplete="new-password" /></label>{state.error&&<p className="admin-form-error">{state.error}</p>}{state.success&&<p className="admin-form-success">{state.success}</p>}<button className="admin-primary-button" disabled={pending}><KeyRound />{pending?"Updating...":"Change password"}</button></form>;
}
