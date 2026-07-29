import { ShieldCheck, UserRound } from "lucide-react";
import { getAdmin } from "@/lib/auth";
import { PasswordForm, ProfileForm } from "@/components/admin-settings-forms";
export const metadata = { title: "Settings" };
export default async function SettingsPage() { const admin=(await getAdmin())!; return <><div className="admin-page-heading"><div><p>Account control</p><h1 className="display">Settings</h1></div><span>Secure profile</span></div><div className="settings-grid"><section className="admin-panel"><div className="admin-panel-head"><div><p>Personal information</p><h2><UserRound/> Profile settings</h2></div></div><ProfileForm admin={admin}/></section><section className="admin-panel"><div className="admin-panel-head"><div><p>Account security</p><h2><ShieldCheck/> Change password</h2></div></div><PasswordForm/></section></div></>; }
