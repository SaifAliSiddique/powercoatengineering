import Image from "next/image";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import type { Admin } from "@/lib/db";
import { logoutAdmin } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin-nav";

export function AdminShell({ admin, children }: { admin: Admin; children: React.ReactNode }) {
  return <div className="admin-app">
    <aside className="admin-sidebar">
      <Link href="/admin" className="admin-side-logo"><Image src="/images/powercoat-logo.png" alt="PowerCoat" width={1536} height={1024} /></Link>
      <AdminNav />
      <div className="admin-sidebar-bottom">
        <Link href="/" target="_blank"><ExternalLink />View website</Link>
        <form action={logoutAdmin}><button><LogOut />Sign out</button></form>
      </div>
    </aside>
    <div className="admin-main">
      <header className="admin-topbar"><div><span>PowerCoat</span><b>Control Center</b></div><div className="admin-user"><span>{admin.name.slice(0, 1).toUpperCase()}</span><div><b>{admin.name}</b><small>{admin.email}</small></div></div></header>
      <main className="admin-content">{children}</main>
    </div>
  </div>;
}
