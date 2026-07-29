import Link from "next/link";
import { ArrowLeft, FileCheck2 } from "lucide-react";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

export function LegalPage({ eyebrow, title, intro, updated, sections }: {
  eyebrow: string; title: string; intro: string; updated: string; sections: LegalSection[];
}) {
  return (
    <>
      <section className="legal-hero grid-noise">
        <div className="container legal-hero-inner">
          <div className="legal-icon"><FileCheck2 /></div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display hero-silver">{title}</h1>
          <p>{intro}</p>
          <span>Last updated: {updated}</span>
        </div>
      </section>
      <section className="legal-section grid-noise">
        <div className="container legal-layout">
          <aside>
            <p className="eyebrow">On this page</p>
            <nav>{sections.map((section, index) => (
              <a href={`#section-${index + 1}`} key={section.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>{section.title}
              </a>
            ))}</nav>
          </aside>
          <article className="legal-content">
            {sections.map((section, index) => (
              <section id={`section-${index + 1}`} key={section.title}>
                <div className="legal-number">{String(index + 1).padStart(2, "0")}</div>
                <h2 className="display">{section.title}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
              </section>
            ))}
            <div className="legal-contact">
              <div><p className="eyebrow">Need clarification?</p><h2 className="display">Talk to PowerCoat.</h2></div>
              <Link href="/contact" className="btn btn-gold">Contact us</Link>
            </div>
            <Link href="/" className="legal-back"><ArrowLeft /> Back to home</Link>
          </article>
        </div>
      </section>
    </>
  );
}
