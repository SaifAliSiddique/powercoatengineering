import Image from "next/image";
import {
  Target,
  Eye,
  Gem,
  Users,
  ShieldCheck,
  Timer,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CTA } from "@/components/cta";
export const metadata = { title: "About Us" };
export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About PowerCoat"
        title="Crafted by skill."
        accentTitle="Driven by standards."
        text="An engineering partner built around precision, accountability and an uncompromising finish."
      />
      <section className="section story-section">
        <div className="container grid lg:grid-cols-[.85fr_1.15fr] gap-20 items-center">
          <Reveal className="story-copy">
            <p className="eyebrow">Our story</p>
            <h2 className="story-title display mt-4">
              <span className="hero-silver">Fabrication expertise.</span>
              <span className="hero-gold">Human attention.</span>
            </h2>
            <p className="text-neutral-400 leading-8 mt-6">
              PowerCoat Engineering was founded on a simple conviction: quality
              should be visible in the finish and measurable in the performance.
              Today, we help fabricators, manufacturers and project teams turn
              raw metal into dependable, beautifully finished components.
            </p>
            <div className="story-points">
              {[
                [ShieldCheck, "Quality controlled"],
                [Timer, "Reliable timelines"],
                [Sparkles, "Premium finish"],
              ].map(([I, label]) => {
                const Icon = I as typeof ShieldCheck;
                return (
                  <div key={label as string}>
                    <Icon />
                    <span>{label as string}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>
          <Reveal className="story-visual relative h-[590px]">
            <Image
              fill
              className="object-cover"
              src="/images/metal-fabrication.png"
              alt="PowerCoat workshop"
            />
            <div className="story-badge">
              <strong className="display">10+</strong>
              <span>
                Years of
                <br />
                hands-on craft
              </span>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section values-section">
        <div className="container">
          <div className="values-heading">
            <div>
              <p className="eyebrow">What guides us</p>
              <h2 className="display">
                <span className="hero-silver">Purpose with</span>{" "}
                <span className="hero-gold">principle.</span>
              </h2>
            </div>
            <p>Three commitments shape how we work, decide and deliver.</p>
          </div>
          <div className="values-grid">
            {[
              [
                Target,
                "Our Mission",
                "Deliver dependable engineering and finishing solutions that add value, protection and pride.",
              ],
              [
                Eye,
                "Our Vision",
                "Become the region's most trusted name for premium finishing and fabrication.",
              ],
              [
                Gem,
                "Our Values",
                "Precision, ownership, honesty, continuous improvement and respect for every client.",
              ],
            ].map(([I, t, d], i) => {
              const Icon = I as typeof Target;
              return (
                <article className="value-card" key={t as string}>
                  <span className="value-number display">0{i + 1}</span>
                  <div className="value-icon">
                    <Icon />
                  </div>
                  <h3 className="display">{t as string}</h3>
                  <p>{d as string}</p>
                  <i />
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section growth-section">
        <div className="container">
          <div className="growth-heading">
            <div>
              <p className="eyebrow">How we grew</p>
              <h2 className="display">
                <span className="hero-silver">A culture of</span>{" "}
                <span className="hero-gold">better.</span>
              </h2>
            </div>
            <p>
              From hands-on foundations to a complete finishing partner—each
              stage built deliberately.
            </p>
          </div>
          <div className="growth-grid">
            {[
              ["Foundation", "Built around hands-on fabrication experience."],
              [
                "Capability",
                "Expanded into precision cutting and industrial coatings.",
              ],
              [
                "Today",
                "A full-service partner for ambitious industrial work.",
              ],
              [
                "Tomorrow",
                "Smarter systems, stronger finishes and lasting partnerships.",
              ],
            ].map((x, i) => (
              <article className="growth-card" key={x[0]}>
                <div className="growth-node">
                  <span>0{i + 1}</span>
                </div>
                <small>
                  {i === 0
                    ? "Where it began"
                    : i === 3
                      ? "Where we're going"
                      : "The next chapter"}
                </small>
                <h3 className="display">{x[0]}</h3>
                <p>{x[1]}</p>
                <i />
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section team-section">
        <div className="container team-layout">
          <Reveal className="team-image">
            <Image
              fill
              src="/images/metal-fabrication.png"
              alt="PowerCoat fabrication team at work"
              className="object-cover"
            />
            <div className="team-image-overlay" />
            <span className="team-image-label">
              <Users /> Skilled hands. Shared standard.
            </span>
          </Reveal>
          <Reveal className="team-copy">
            <p className="eyebrow">The people behind the precision</p>
            <h2 className="display">
              <span className="hero-silver">One experienced team.</span>
              <span className="hero-gold">One quality standard.</span>
            </h2>
            <p>
              Our strength is the people who plan, prepare, fabricate, coat and
              inspect every component with care.
            </p>
            <div className="team-metrics">
              <div>
                <strong className="display">10+</strong>
                <span>Years combined craft</span>
              </div>
              <div>
                <strong className="display">01</strong>
                <span>Shared quality system</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  );
}
