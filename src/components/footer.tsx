import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/social-icons";
const company = [
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];
const serviceLinks = [
  ["Powder Coating", "/services#powder-coating"],
  ["Laser Cutting", "/services#laser-cutting"],
  ["Metal Fabrication", "/services#metal-fabrication"],
  ["Surface Protection", "/services#surface-protection"],
];
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-logo" aria-label="PowerCoat Engineering home">
              <Image
                src="/images/powercoat-logo.png"
                alt="PowerCoat Engineering"
                width={1536}
                height={1024}
              />
            </Link>
            <p>
              Precision fabrication and premium finishing—built around quality,
              delivered with pride.
            </p>
            <div className="footer-socials">
              <a href="https://www.facebook.com/powercoatengineering" target="_blank" rel="noreferrer" aria-label="PowerCoat Engineering on Facebook"><FacebookIcon /></a>
              <a href="https://www.instagram.com/powercoatengineering/" target="_blank" rel="noreferrer" aria-label="PowerCoat Engineering on Instagram"><InstagramIcon /></a>
              <a href="https://www.tiktok.com/@powercoatengineering" target="_blank" rel="noreferrer" aria-label="PowerCoat Engineering on TikTok"><TikTokIcon /></a>
            </div>
          </div>
          <div className="footer-links">
            <h3>Company</h3>
            {company.map(([name, href]) => (
              <Link href={href} key={name}>
                {name}
                <ArrowUpRight />
              </Link>
            ))}
          </div>
          <div className="footer-links">
            <h3>Capabilities</h3>
            {serviceLinks.map(([name, href]) => (
              <Link href={href} key={name}>
                {name}
                <ArrowUpRight />
              </Link>
            ))}
          </div>
          <div className="footer-connect">
            <h3>Talk to PowerCoat</h3>
            <a href="tel:+923132766359">
              <Phone />
              +92 313 2766359
            </a>
            <a href="mailto:powercoatengineering@gmail.com">
              <Mail />
              powercoatengineering@gmail.com
            </a>
            <span>
              <MapPin />
              Pakistan
            </span>
            <div className="footer-newsletter">
              <p>Industry insights, directly to your inbox.</p>
              <div>
                <input
                  type="email"
                  aria-label="Email address"
                  placeholder="Your email address"
                />
                <button aria-label="Subscribe">
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© 2026 PowerCoat Engineering</span>
          <div>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          </div>
          <span>Built on quality. Finished to perfection.</span>
        </div>
      </div>
    </footer>
  );
}
