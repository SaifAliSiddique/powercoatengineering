import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy Policy", description: "How PowerCoat Engineering collects, uses and protects your information." };

const sections: LegalSection[] = [
  { title: "Information we collect", paragraphs: ["We collect information you choose to provide when requesting a quote, contacting our team or subscribing to updates."], items: ["Your name, company, phone number and email address.", "Project requirements, drawings, specifications and messages you submit.", "Basic technical data such as browser type, device information and pages visited, where analytics are enabled."] },
  { title: "How we use information", paragraphs: ["We use personal information only where it helps us respond, deliver our services and improve the experience of working with PowerCoat Engineering."], items: ["To prepare quotations and respond to enquiries.", "To plan, communicate and deliver requested services.", "To maintain service, security and business records.", "To send relevant updates where you have chosen to receive them."] },
  { title: "Sharing and disclosure", paragraphs: ["We do not sell or rent your personal information. Information may be shared with trusted service providers only where necessary to operate our website, communicate with you or deliver an agreed service. We may also disclose information where required by applicable law."] },
  { title: "Cookies and analytics", paragraphs: ["Our website may use essential cookies for normal operation and limited analytics to understand site performance. You can restrict non-essential cookies through your browser settings, although some website functions may be affected."] },
  { title: "Data security and retention", paragraphs: ["We apply reasonable administrative and technical safeguards designed to protect information against unauthorised access, loss or misuse. Information is retained only for as long as needed for the purpose for which it was collected, our legitimate business records or legal obligations."] },
  { title: "Your choices and rights", paragraphs: ["You may ask us to access, correct or delete personal information we hold about you, subject to applicable legal and record-keeping requirements. You may unsubscribe from marketing communication at any time."] },
  { title: "Contact us", paragraphs: ["For privacy questions or requests, email powercoatengineering@gmail.com or call +92 313 2766359. We will review and respond to reasonable requests as promptly as possible."] },
];

export default function PrivacyPolicyPage() {
  return <LegalPage eyebrow="Your information" title="Privacy Policy" intro="A clear explanation of what we collect, why we use it and how we protect it." updated="29 July 2026" sections={sections} />;
}
