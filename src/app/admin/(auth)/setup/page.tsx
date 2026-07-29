import Image from "next/image";
import { redirect } from "next/navigation";
import { AdminAuthForm } from "@/components/admin-auth-form";
import { getAdmin, hasAdmin } from "@/lib/auth";
import { setupAdmin } from "@/app/admin/actions";

export const metadata = { title: "Admin Setup" };
export default async function SetupPage() {
  if (await getAdmin()) redirect("/admin");
  if (hasAdmin()) redirect("/admin/login");
  return <main className="admin-auth-page">
    <div className="admin-auth-visual"><Image fill src="/images/finished-parts.png" alt="Finished PowerCoat components" priority /><div /><blockquote className="display">Your website.<br /><span>Your control room.</span></blockquote></div>
    <div className="admin-auth-panel">
      <Image className="admin-auth-logo" src="/images/powercoat-logo.png" alt="PowerCoat Engineering" width={1536} height={1024} priority />
      <p className="eyebrow">First-time setup</p><h1 className="display">Create your admin.</h1><p>This will be the protected owner account for your dashboard.</p>
      <AdminAuthForm action={setupAdmin} setup />
      <small>Choose a strong password with at least 8 characters</small>
    </div>
  </main>;
}
