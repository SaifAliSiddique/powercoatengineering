import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTA } from "@/components/cta";
export const metadata = { title: "Projects" };
const caseStudies = [
  {
    category: "Laser Cutting",
    image: "/images/hero-laser.png",
    title: "Precision-cut panels for control enclosures.",
    description:
      "A manufacturing client needed repeatable sheet-metal panels with dense ventilation patterns, clean apertures and tight dimensional control. We optimized the cutting layout, verified the first article and completed the production run with consistent edge quality and minimal material waste.",
    metricOne: "±0.2 mm",
    metricOneLabel: "Cutting tolerance",
    metricTwo: "18% less",
    metricTwoLabel: "Material waste",
  },
  {
    category: "Metal Fabrication",
    image: "/images/metal-fabrication.png",
    title: "Fabricated frames built for demanding loads.",
    description:
      "The brief called for a rigid welded frame that could withstand daily production use without distortion. Our team prepared the jig, controlled the welding sequence and checked critical dimensions throughout fabrication before completing final surface preparation.",
    metricOne: "100%",
    metricOneLabel: "Dimensional inspection",
    metricTwo: "On time",
    metricTwoLabel: "Production handover",
  },
  {
    category: "Industrial Finishing",
    image: "/images/finished-parts.png",
    title: "A consistent finish across a mixed component batch.",
    description:
      "Multiple enclosure sizes and fabricated parts needed one uniform, durable appearance. We standardized surface preparation, matched coating parameters across the batch and inspected coverage, texture and finish consistency before protected packing.",
    metricOne: "500+ hrs",
    metricOneLabel: "Protection target",
    metricTwo: "Zero",
    metricTwoLabel: "Rejected finishes",
  },
];
export default function Projects() {
  return (
    <>
      <PageHero
        eyebrow="Selected projects"
        title="Proof in"
        accentTitle="every detail."
        text="A portfolio of demanding briefs, considered solutions and finishes built to last."
        index="03"
        tags={["Precision outcomes", "Verified quality", "On-time delivery"]}
        scrollText="View case studies"
        image="/images/hero-laser.png"
      />
      <section className="section projects-section">
        <div className="container projects-list">
          {caseStudies.map((project, i) => (
            <article
              className={`project-case ${i % 2 ? "project-case-reverse" : ""}`}
              key={project.title}
            >
              <div className="project-case-image">
                <Image
                  fill
                  src={project.image}
                  alt={project.title}
                  className="object-cover"
                />
                <span className="project-case-label">Case study 0{i + 1}</span>
                <div className="project-image-overlay" />
              </div>
              <div className="project-case-copy">
                <p className="eyebrow">{project.category}</p>
                <h2 className="display">
                  <span className="hero-silver">{project.title}</span>
                </h2>
                <p>{project.description}</p>
                <div className="project-results">
                  <div>
                    <b className="display">{project.metricOne}</b>
                    <p>{project.metricOneLabel}</p>
                  </div>
                  <div>
                    <b className="display">{project.metricTwo}</b>
                    <p>{project.metricTwoLabel}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
