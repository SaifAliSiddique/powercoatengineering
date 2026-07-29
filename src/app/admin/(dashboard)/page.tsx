import Link from "next/link";
import { ArrowUpRight, Eye, MessageSquareText, Star, Users } from "lucide-react";
import db, { type Submission } from "@/lib/db";

type Daily = { day: string; views: number; visitors: number };
export const dynamic = "force-dynamic";
export default function DashboardPage() {
  const views = (db.prepare("SELECT COUNT(*) AS count FROM visits WHERE visited_at >= datetime('now','-30 days')").get() as { count: number }).count;
  const visitors = (db.prepare("SELECT COUNT(DISTINCT visitor_hash) AS count FROM visits WHERE visited_at >= datetime('now','-30 days')").get() as { count: number }).count;
  const submissions = (db.prepare("SELECT COUNT(*) AS count FROM submissions WHERE created_at >= datetime('now','-30 days')").get() as { count: number }).count;
  const newLeads = (db.prepare("SELECT COUNT(*) AS count FROM submissions WHERE status='new'").get() as { count: number }).count;
  const reviews = (db.prepare("SELECT COUNT(*) AS count FROM reviews WHERE is_published=1").get() as { count: number }).count;
  const daily = db.prepare(`WITH RECURSIVE dates(day) AS (SELECT date('now','-13 days') UNION ALL SELECT date(day,'+1 day') FROM dates WHERE day < date('now')) SELECT day, COUNT(visits.id) views, COUNT(DISTINCT visits.visitor_hash) visitors FROM dates LEFT JOIN visits ON date(visits.visited_at)=dates.day GROUP BY day ORDER BY day`).all() as Daily[];
  const maxViews = Math.max(...daily.map((item) => item.views), 1);
  const recent = db.prepare("SELECT * FROM submissions ORDER BY created_at DESC LIMIT 5").all() as Submission[];
  return <>
    <div className="admin-page-heading"><div><p>Live business overview</p><h1 className="display">Dashboard</h1></div><span>Last 30 days</span></div>
    <div className="admin-kpis">
      {[[Eye,"Page views",views,"Website traffic"],[Users,"Unique visitors",visitors,"Distinct visitors"],[MessageSquareText,"Form submissions",submissions,`${newLeads} awaiting response`],[Star,"Published reviews",reviews,"Homepage carousel"]].map(([Icon,label,count,note]) => { const I=Icon as typeof Eye; return <article key={label as string}><div><I /><span>+ live</span></div><strong>{Number(count).toLocaleString()}</strong><h3>{label as string}</h3><p>{note as string}</p></article>; })}
    </div>
    <div className="admin-dashboard-grid">
      <section className="admin-panel admin-chart-panel"><div className="admin-panel-head"><div><p>Website performance</p><h2>Traffic overview</h2></div><span>14 days</span></div><div className="admin-chart">{daily.map((item) => <div className="admin-chart-col" key={item.day}><div><i style={{height:`${Math.max(4,(item.views/maxViews)*100)}%`}}><span>{item.views}</span></i></div><small>{new Date(`${item.day}T00:00:00`).toLocaleDateString("en",{day:"2-digit",month:"short"})}</small></div>)}</div></section>
      <section className="admin-panel admin-conversion"><div className="admin-panel-head"><div><p>Lead conversion</p><h2>Visitor to enquiry</h2></div></div><div className="conversion-ring" style={{"--value":`${visitors ? Math.min(100,(submissions/visitors)*100) : 0}%`} as React.CSSProperties}><div><strong>{visitors ? ((submissions/visitors)*100).toFixed(1) : "0.0"}%</strong><span>conversion</span></div></div><p>{submissions} enquiries generated from {visitors} unique visitors.</p></section>
    </div>
    <section className="admin-panel admin-recent"><div className="admin-panel-head"><div><p>Incoming enquiries</p><h2>Recent submissions</h2></div><Link href="/admin/submissions">View all <ArrowUpRight /></Link></div>{recent.length ? <div className="admin-table">{recent.map((item)=><div className="admin-table-row" key={item.id}><span className="lead-avatar">{item.name[0]}</span><div><b>{item.name}</b><small>{item.email}</small></div><div><b>{item.service || "General enquiry"}</b><small>{item.company || "Direct client"}</small></div><span className={`status status-${item.status}`}>{item.status}</span><time>{new Date(item.created_at+"Z").toLocaleDateString()}</time></div>)}</div>:<div className="admin-empty">No submissions yet. New website enquiries will appear here.</div>}</section>
  </>;
}
