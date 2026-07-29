import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import db from "@/lib/db";
export async function POST(request:Request){try{const body=await request.json() as {path?:string;visitorId?:string;referrer?:string};if(!body.visitorId||!body.path||body.path.startsWith("/admin"))return NextResponse.json({ok:true});const visitorHash=createHash("sha256").update(body.visitorId).digest("hex");db.prepare("INSERT INTO visits (visitor_hash,path,referrer,user_agent) VALUES (?,?,?,?)").run(visitorHash,body.path.slice(0,250),String(body.referrer||"").slice(0,500),String(request.headers.get("user-agent")||"").slice(0,500));return NextResponse.json({ok:true});}catch{return NextResponse.json({ok:false},{status:400});}}
