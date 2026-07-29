import Image from "next/image";
import { redirect } from "next/navigation";
import { AdminAuthForm } from "@/components/admin-auth-form";
import { getAdmin, hasAdmin } from "@/lib/auth";
import { loginAdmin } from "@/app/admin/actions";

export const metadata = { title: "Admin Login" };
export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin");
  if (!hasAdmin()) redirect("/admin/setup");
  return <main className="admin-auth-page">
    <div className="admin-auth-visual"><Image fill src="/images/metal-fabrication.png" alt="PowerCoat workshop" priority /><div /><blockquote className="display">Control every enquiry.<br /><span>Measure every result.</span></blockquote></div>
    <div className="admin-auth-panel">
      <Image className="admin-auth-logo" src="/images/powercoat-logo.png" alt="PowerCoat Engineering" width={1536} height={1024} priority />
      <p className="eyebrow">Secure administration</p><h1 className="display">Welcome back.</h1><p>Sign in to manage reviews, leads and website performance.</p>
      <AdminAuthForm action={loginAdmin} />
      <small>Protected administrative access</small>
    </div>
  </main>;
}
