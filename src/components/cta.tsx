import Link from "next/link";
import { ArrowUpRight, PhoneCall } from "lucide-react";
export function CTA() {
  return (
    <section className="section cta-section">
      <div className="container cta-panel">
        <div className="cta-copy">
          <p className="eyebrow">Let&apos;s build something exceptional</p>
          <h2 className="display">
            <span className="hero-silver">Ready to start</span>
            <span className="hero-gold">your project?</span>
          </h2>
          <p>
            Share your requirements with our team. We&apos;ll respond with
            practical next steps and a clear quote.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/contact" className="btn btn-gold">
              Get a free quote <ArrowUpRight />
            </Link>
            <a href="tel:+923132766359" className="btn btn-outline">
              <PhoneCall size={16} /> +92 313 2766359
            </a>
          </div>
        </div>
        <div className="cta-aside">
          <span className="display">24H</span>
          <p>
            Average quote
            <br />
            response time
          </p>
          <i />
        </div>
      </div>
    </section>
  );
}
