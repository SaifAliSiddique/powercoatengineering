import Link from "next/link";
import Image from "next/image";
import { ReviewsCarousel } from "@/components/reviews-carousel";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Flame,
  ScanLine,
  ShieldCheck,
  MessagesSquare,
  PencilRuler,
  Cog,
  BadgeCheck,
  Truck,
} from "lucide-react";
import { services, gallery } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { CTA } from "@/components/cta";
import { AnimatedStats } from "@/components/animated-stats";
export default function Home() {
  return (
    <>
      <section className="hero-stage relative min-h-screen flex items-center overflow-hidden py-32">
        <Image
          fill
          priority
          className="object-cover opacity-78"
          src="/images/hero-laser.png"
          alt="Precision metal fabrication workshop"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
        <div className="container relative z-10">
          <Reveal className="hero-panel max-w-[970px]">
            <div className="hero-service-strip">
              <span>Powder Coating</span>
              <i />
              <span>Laser Cutting</span>
              <i />
              <span>Precision Finishing</span>
            </div>
            <p className="hero-welcome">Welcome to</p>
            <p className="eyebrow mb-5">
              Precision â€¢ Protection â€¢ Performance
            </p>
            <h1 className="hero-title display">
              <span className="hero-silver">PowerCoat</span>
              <span className="hero-gold">Engineering</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base sm:text-xl text-neutral-300 leading-8">
              Professional powder coating, laser cutting and metal
              fabricationâ€”engineered to perform and finished to impress.
            </p>
            <div className="hero-tagline">
              <span />
              Built on quality. <b>Finished to perfection.</b>
              <span />
            </div>
            <div className="hero-capabilities">
              {[
                [Flame, "Powder Coating"],
                [ScanLine, "Laser Cutting"],
                [ShieldCheck, "Precision Finishing"],
              ].map(([Icon, label]) => {
                const I = Icon as typeof Flame;
                return (
                  <div key={label as string}>
                    <I />
                    <b>{label as string}</b>
                  </div>
                );
              })}
            </div>
            <div className="hero-actions flex flex-wrap justify-center gap-3 mt-7">
              <Link className="btn btn-gold" href="/contact">
                Get free quote <ArrowUpRight size={17} />
              </Link>
              <Link className="btn btn-outline" href="/services">
                Our services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      <AnimatedStats />
      <section className="section grid-noise about-preview">
        <div className="container grid lg:grid-cols-[1.08fr_.92fr] gap-20 items-center">
          <Reveal className="about-visual relative h-[560px]">
            <Image
              fill
              className="object-cover"
              src="/images/finished-parts.png"
              alt="Premium finished metal parts"
            />
            <div className="about-badge absolute -bottom-6 -right-3 sm:-right-6 text-black p-7">
              <b className="display text-4xl">No compromise.</b>
              <p className="text-xs font-bold uppercase tracking-widest">
                From raw metal to final finish
              </p>
            </div>
          </Reveal>
          <Reveal className="about-copy">
            <p className="eyebrow">Who we are</p>
            <h2 className="about-title display mt-4">
              <span className="hero-silver">Quality built into</span>
              <span className="hero-gold">every surface.</span>
            </h2>
            <p className="text-neutral-400 leading-8 mt-7">
              PowerCoat Engineering combines modern equipment, skilled hands and
              rigorous quality control to deliver premium industrial finishing
              and fabrication solutions.
            </p>
            <p className="text-neutral-400 leading-8 mt-4">
              We treat every component as a promiseâ€”precisely made, properly
              protected and professionally finished.
            </p>
            <div className="about-points">
              <span>Modern equipment</span>
              <span>Controlled process</span>
              <span>Premium finish</span>
            </div>
            <Link href="/about" className="btn btn-gold mt-8">
              Discover our story <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="section services-preview">
        <div className="container">
          <Reveal>
            <div className="flex flex-wrap justify-between items-end gap-5 mb-12">
              <div>
                <p className="eyebrow">Capabilities</p>
                <h2 className="services-title display mt-3">
                  <span className="hero-silver">What we</span>{" "}
                  <span className="hero-gold">do.</span>
                </h2>
              </div>
              <p className="text-neutral-400 max-w-sm">
                One reliable partner from first cut to final coat.
              </p>
            </div>
          </Reveal>
          <div className="service-grid">
            {services.map((s, i) => (
              <Reveal
                key={s.slug}
                className={`service-item service-item-${i + 1}`}
              >
                <Link
                  href={`/services#${s.slug}`}
                  className="service-card group"
                >
                  <div className="service-image">
                    <Image fill src={s.image} alt={s.title} />
                    <span />
                  </div>
                  <div className="service-body">
                    <div className="flex justify-between items-center">
                      <span className="service-icon">
                        <s.icon />
                      </span>
                      <span className="service-number display">0{i + 1}</span>
                    </div>
                    <h3 className="display">{s.title}</h3>
                    <p>{s.short}</p>
                    <span className="service-link">
                      Explore <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section edge-section">
        <div className="container">
          <div className="grid lg:grid-cols-[.7fr_1.3fr] gap-20 items-start">
            <Reveal className="edge-intro">
              <p className="eyebrow">The PowerCoat edge</p>
              <h2 className="edge-title display mt-4">
                <span className="hero-silver">Why serious</span>
                <span className="hero-gold">projects choose us.</span>
              </h2>
              <p>
                Built around disciplined processes, capable people and finishes
                that hold up under pressure.
              </p>
              <div className="edge-seal">
                <strong className="display">Zero</strong>
                <span>
                  Shortcuts
                  <br />
                  at every stage
                </span>
              </div>
            </Reveal>
            <div className="edge-grid">
              {[
                "Premium quality",
                "Modern equipment",
                "Experienced team",
                "Fast turnaround",
                "Reliable service",
                "Industrial-grade finishes",
              ].map((x, i) => (
                <div key={x} className="edge-card">
                  <span className="edge-check">
                    <Check size={15} />
                  </span>
                  <div>
                    <small>0{i + 1}</small>
                    <b>{x}</b>
                    <p>
                      Controlled process. Measurable results. Zero shortcuts.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section process-section">
        <div className="container">
          <div className="process-heading">
            <div>
              <p className="eyebrow">Our proven process</p>
              <h2 className="process-title display">
                <span className="hero-silver">Clear from brief</span>
                <span className="hero-gold">to delivery.</span>
              </h2>
            </div>
            <p>
              Five controlled stages. One accountable team. A finish that meets
              the brief.
            </p>
          </div>
          <div className="process-track">
            {[
              [
                MessagesSquare,
                "Consultation",
                "We define scope, finish and timeline.",
              ],
              [
                PencilRuler,
                "Design & Planning",
                "Drawings and workflow are verified.",
              ],
              [
                Cog,
                "Production",
                "Skilled execution with calibrated equipment.",
              ],
              [
                BadgeCheck,
                "Quality Inspection",
                "Every detail is checked against spec.",
              ],
              [
                Truck,
                "Delivery",
                "Protected, documented and delivered on time.",
              ],
            ].map(([Icon, x, desc], i) => {
              const I = Icon as typeof Cog;
              return (
                <div className="process-step" key={x as string}>
                  <div className="process-node">
                    <I />
                    <span>0{i + 1}</span>
                  </div>
                  <h3 className="display">{x as string}</h3>
                  <p>{desc as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section work-section">
        <div className="container">
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="work-title display mt-3">
                <span className="hero-silver">Made to</span>{" "}
                <span className="hero-gold">perform.</span>
              </h2>
            </div>
            <Link href="/gallery" className="btn btn-gold work-gallery-button hidden sm:flex">
              View gallery <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="work-grid">
            {gallery.slice(0, 5).map(([cat, img], i) => (
              <Link
                href="/gallery"
                key={cat}
                className={`work-tile group ${i === 0 ? "work-featured" : ""}`}
              >
                <Image fill src={img} alt={cat} className="object-cover" />
                <div className="work-overlay" />
                <span className="work-index">0{i + 1}</span>
                <div className="work-caption">
                  <small>Selected project</small>
                  <b className="display">{cat}</b>
                  <span>
                    View case <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ReviewsCarousel />
      <CTA />
    </>
  );
}
