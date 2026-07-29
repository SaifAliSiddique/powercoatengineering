"use client";
import { useActionState } from "react";
import { Save, Star } from "lucide-react";
import { saveReview, type ActionState } from "@/app/admin/actions";
import type { Review } from "@/lib/db";

export function AdminReviewForm({ review }: { review?: Review }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveReview, {});
  return <form action={action} className="admin-form-grid">
    {review && <input type="hidden" name="id" value={review.id} />}
    <label><span>Reviewer name</span><input name="author" required defaultValue={review?.author} placeholder="Client name" /></label>
    <label><span>Role / designation</span><input name="role" defaultValue={review?.role} placeholder="Operations Director" /></label>
    <label><span>Company</span><input name="company" defaultValue={review?.company} placeholder="Company name (optional)" /></label>
    <label><span>Rating</span><select name="rating" defaultValue={review?.rating || 5}>{[5,4,3,2,1].map(r=><option value={r} key={r}>{r} stars</option>)}</select></label>
    <label className="admin-field-wide"><span>Review</span><textarea name="content" required minLength={10} defaultValue={review?.content} placeholder="Write the client review..." /></label>
    <label className="admin-check"><input type="checkbox" name="isPublished" defaultChecked={review ? Boolean(review.is_published) : true} /><span>Publish on homepage carousel</span></label>
    {state.error && <p className="admin-form-error admin-field-wide">{state.error}</p>}{state.success && <p className="admin-form-success admin-field-wide">{state.success}</p>}
    <button className="admin-primary-button" disabled={pending}><Save />{pending ? "Saving..." : review ? "Save changes" : "Add review"}<Star /></button>
  </form>;
}
