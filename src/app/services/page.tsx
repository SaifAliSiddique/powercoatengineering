import Image from "next/image";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { services } from "@/lib/data";
import { CTA } from "@/components/cta";
export const metadata = { title: "Services" };
export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our capabilities"
        title="Precision at"
        accentTitle="every stage."
        text="Integrated cutting, fabrication, coating and finishing services—all controlled under one exacting standard."
        index="02"
        tags={["Powder coating", "Laser cutting", "Metal fabrication"]}
        scrollText="Explore our services"
        image="/images/powder-coating.png"
      />
      {services.map((s, i) => (
        <section
          id={s.slug}
          className={`section scroll-mt-20 service-detail-section ${i % 2 ? "service-detail-alt" : ""}`}
          key={s.slug}
        >
          <span className="service-bg-number display">0{i + 1}</span>
          <div className="container service-detail-layout">
            <div
              className={`service-detail-media ${i % 2 ? "lg:order-2" : ""}`}
            >
              <Image
                fill
                src={s.image}
                alt={s.title}
                className="object-cover"
              />
              <span className="service-detail-icon">
                <s.icon />
              </span>
              <div className="service-media-caption">
                <small>PowerCoat capability</small>
                <b className="display">{s.title}</b>
              </div>
            </div>
            <div className="service-detail-content">
              <p className="eyebrow">0{i + 1} / Service</p>
              <h2 className="display service-detail-title">{s.title}</h2>
              <p className="service-detail-copy">
                {s.short} Our controlled workflow combines thorough preparation,
                calibrated machinery and disciplined inspection for repeatable,
                production-ready results.
              </p>
              <div className="service-benefits">
                {[
                  "Consistent premium quality",
                  "Reliable lead times",
                  "Custom specifications",
                  "Quality-inspected output",
                ].map((x) => (
                  <span key={x}>
                    <Check size={16} />
                    {x}
                  </span>
                ))}
              </div>
              <details className="service-faq">
                <summary>Common applications & FAQ</summary>
                <p>
                  Ideal for architectural metal, machine components, enclosures,
                  frames, automotive parts and custom industrial assemblies.
                  Contact us with drawings or samples for a precise
                  recommendation.
                </p>
              </details>
              <Link href="/contact" className="btn btn-gold mt-7">
                Request quote <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      ))}
      <CTA />
    </>
  );
}
