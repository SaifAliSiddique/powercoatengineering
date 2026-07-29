import { Phone, Mail, Clock, MapPin } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Start a conversation"
        title="Let's build"
        accentTitle="your next project."
        text="Share your requirements, drawings or timeline. We'll respond with practical next steps and a clear quote."
        index="05"
        tags={["Fast response", "Clear quotation", "Practical guidance"]}
        scrollText="Start your enquiry"
        image="/images/metal-fabrication.png"
      />
      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-details">
            <p className="eyebrow">Contact details</p>
            <h2 className="display">
              <span className="hero-silver">Talk to</span>
              <span className="hero-gold">the team.</span>
            </h2>
            <p className="contact-intro">
              Have drawings, quantities or a finish in mind? Send them over and
              we&apos;ll help define the right next step.
            </p>
            <div className="contact-items">
              {[
                [Phone, "Call us", "+92 313 2766359"],
                [Mail, "Email us", "powercoatengineering@gmail.com"],
                [Clock, "Working hours", "Monday - Saturday, 8:00 - 18:00"],
                [MapPin, "Service area", "Pakistan"],
              ].map(([I, t, v]) => {
                const Icon = I as typeof Phone;
                return (
                  <div className="contact-item" key={t as string}>
                    <span>
                      <Icon size={19} />
                    </span>
                    <div>
                      <b>{t as string}</b>
                      <p>{v as string}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="contact-form-panel">
            <span className="contact-form-number display">01</span>
            <p className="eyebrow mb-5">Request a free quote</p>
            <h3 className="display">Tell us what you need.</h3>
            <ContactForm />
          </div>
        </div>
      </section>
      <section className="contact-area">
        <div className="contact-area-image" />
        <div className="contact-area-overlay" />
        <div className="container contact-area-content">
          <div>
            <p className="eyebrow">Our service area</p>
            <h3 className="display">
              <span className="hero-silver">Built locally.</span>
              <span className="hero-gold">Serving Pakistan.</span>
            </h3>
            <p>
              Coating, cutting and fabrication support for manufacturers,
              contractors and project teams.
            </p>
          </div>
          <div className="contact-location">
            <MapPin />
            <span>
              <b>PowerCoat Engineering</b>
              <small>Pakistan</small>
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
