import { NextResponse } from "next/server";
import db, { type Review } from "@/lib/db";
export const dynamic = "force-dynamic";
export async function GET(){const rows=db.prepare("SELECT * FROM reviews WHERE is_published=1 ORDER BY sort_order,created_at DESC").all() as Review[];const rating=rows.length?rows.reduce((sum,row)=>sum+row.rating,0)/rows.length:0;return NextResponse.json({configured:true,businessName:"PowerCoat Engineering",rating,totalReviews:rows.length,reviews:rows.map(row=>({id:String(row.id),author:row.author,rating:row.rating,text:row.content,published:[row.role,row.company].filter(Boolean).join(" · ")||"Verified client"}))});}
