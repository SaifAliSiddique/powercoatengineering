"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLink, Quote } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type Review = { id: string; author: string; authorUrl?: string; photo?: string; rating: number; text: string; published: string };
type ReviewsResponse = { configured: boolean; businessName?: string; rating?: number; totalReviews?: number; googleUrl?: string; reviews: Review[] };

const fallback: Review = {
  id: "fallback",
  author: "Manufacturing Client",
  rating: 5,
  text: "Their finish quality, communication and turnaround exceeded every expectation.",
  published: "Client perspective",
};

export function ReviewsCarousel() {
  const [data, setData] = useState<ReviewsResponse>({ configured: false, rating: 5, reviews: [fallback] });
  const [active, setActive] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const reviews = data.reviews.length ? data.reviews : [fallback];
  const move = useCallback((direction: number) => setActive((current) => (current + direction + reviews.length) % reviews.length), [reviews.length]);

  useEffect(() => {
    fetch("/api/reviews").then((response) => response.json()).then((result: ReviewsResponse) => {
      if (result.reviews?.length) { setData(result); setActive(0); }
    }).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (reviews.length < 2) return;
    const timer = window.setInterval(() => move(1), 6500);
    return () => window.clearInterval(timer);
  }, [move, reviews.length]);

  const review = reviews[active];
  return (
    <section
      className="section testimonial-section"
      aria-label="Customer reviews"
      onPointerDown={(event) => { pointerStart.current = event.clientX; }}
      onPointerUp={(event) => {
        if (pointerStart.current !== null && Math.abs(event.clientX - pointerStart.current) > 45) move(event.clientX < pointerStart.current ? 1 : -1);
        pointerStart.current = null;
      }}
    >
      <Image fill src="/images/finished-parts.png" alt="Finished metal components" className="object-cover" />
      <div className="testimonial-overlay" />
      <div className="container testimonial-wrap">
        <div className="quote-column">
          <div className="quote-mark"><Quote /></div>
          <div className="review-count"><b>{String(active + 1).padStart(2, "0")}</b><span>/ {String(reviews.length).padStart(2, "0")}</span></div>
        </div>
        <div className="testimonial-content" key={review.id}>
          <div className="testimonial-topline">
            <p className="eyebrow">{data.configured ? "Customer review" : "Client perspective"}</p>
            {data.googleUrl && <a href={data.googleUrl} target="_blank" rel="noreferrer">View on Google <ExternalLink /></a>}
          </div>
          <div className="testimonial-rating">
            {Array.from({ length: 5 }, (_, index) => <span className={index < review.rating ? "filled" : ""} key={index}>&#9733;</span>)}
            <small>{data.rating ? `${data.rating.toFixed(1)} / 5.0` : `${review.rating}.0 / 5.0`}{data.totalReviews ? ` \u00b7 ${data.totalReviews} reviews` : ""}</small>
          </div>
          <blockquote className="display">&ldquo;{review.text}&rdquo;</blockquote>
          <div className="testimonial-footer">
            <div className="testimonial-author">
              {review.photo && <span className="review-avatar" style={{ backgroundImage: `url("${review.photo}")` }} aria-hidden="true" />}
              <div><b>{review.author}</b><span>{review.published}</span></div>
            </div>
            <div className="review-controls">
              <button onClick={() => move(-1)} aria-label="Previous review"><ArrowLeft /></button>
              <div>{reviews.map((item, index) => <button aria-label={`Show review ${index + 1}`} className={index === active ? "active" : ""} onClick={() => setActive(index)} key={item.id} />)}</div>
              <button onClick={() => move(1)} aria-label="Next review"><ArrowRight /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
