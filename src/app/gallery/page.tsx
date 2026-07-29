import { PageHero } from "@/components/page-hero";
import { GalleryGrid } from "@/components/gallery-grid";
import { CTA } from "@/components/cta";
export const metadata = { title: "Gallery" };
export default function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="Inside PowerCoat"
        title="Precision."
        accentTitle="Captured."
        text="Explore our workshop, processes and finished work up close."
        index="04"
        tags={["Processes", "Workshop", "Finished work"]}
        scrollText="Explore the gallery"
        image="/images/finished-parts.png"
      />
      <section className="section gallery-section">
        <div className="container">
          <GalleryGrid />
        </div>
      </section>
      <CTA />
    </>
  );
}
