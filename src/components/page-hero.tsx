import { ArrowDownRight } from "lucide-react";
export function PageHero({
  eyebrow,
  title,
  accentTitle,
  text,
  index = "01",
  tags = ["Precision", "Accountability", "Uncompromising finish"],
  scrollText = "Discover our story",
  image = "/images/metal-fabrication.png",
}: {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  text: string;
  index?: string;
  tags?: string[];
  scrollText?: string;
  image?: string;
}) {
  return (
    <section className="page-hero">
      <div
        className="page-hero-image"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="page-hero-overlay" />
      <div className="container page-hero-inner">
        <div className="page-hero-copy">
          <div className="page-hero-kicker">
            <span>{index}</span>
            <p>{eyebrow}</p>
          </div>
          <h1 className="display">
            <span className="hero-silver">{title}</span>
            {accentTitle && <span className="hero-gold">{accentTitle}</span>}
          </h1>
          <p className="page-hero-text">{text}</p>
          <div className="page-hero-tags">
            {tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
        <div className="page-hero-scroll">
          <ArrowDownRight />
          <span>{scrollText}</span>
        </div>
      </div>
    </section>
  );
}
