import { Star, Trash2 } from "lucide-react";
import db, { type Review } from "@/lib/db";
import { AdminReviewForm } from "@/components/admin-review-form";
import { deleteReview } from "@/app/admin/actions";
export const dynamic = "force-dynamic";
export const metadata = { title: "Reviews" };
export default function ReviewsPage() {
  const reviews = db.prepare("SELECT * FROM reviews ORDER BY sort_order, created_at DESC").all() as Review[];
  return <><div className="admin-page-heading"><div><p>Homepage content</p><h1 className="display">Reviews</h1></div><span>{reviews.filter(r=>r.is_published).length} published</span></div><section className="admin-panel admin-review-create"><div className="admin-panel-head"><div><p>Add new feedback</p><h2>Create a review</h2></div></div><AdminReviewForm /></section><div className="admin-review-list">{reviews.map(review=><article className="admin-review-card" key={review.id}><div className="admin-review-summary"><div><div className="admin-stars">{Array.from({length:5},(_,i)=><Star className={i<review.rating?"filled":""} key={i}/>)}</div><blockquote>“{review.content}”</blockquote><b>{review.author}</b><span>{[review.role,review.company].filter(Boolean).join(" · ")}</span></div><span className={`status ${review.is_published?"status-contacted":"status-closed"}`}>{review.is_published?"Published":"Draft"}</span></div><details><summary>Edit review</summary><AdminReviewForm review={review}/></details><form action={deleteReview} className="review-delete"><input type="hidden" name="id" value={review.id}/><button><Trash2/>Delete review</button></form></article>)}</div></>;
}
