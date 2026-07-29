import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms governing use of the PowerCoat Engineering website and service enquiries." };

const sections: LegalSection[] = [
  { title: "About these terms", paragraphs: ["These terms govern your use of the PowerCoat Engineering website. By using this website, you agree to these terms. If you do not agree, please discontinue use of the website."] },
  { title: "Website information", paragraphs: ["Website content is provided for general information about our capabilities and services. Images may be illustrative. Specifications, availability, timelines and pricing are confirmed only through a written quotation or agreement."] },
  { title: "Quotes and project orders", items: ["A website enquiry does not create a binding order.", "Quotations remain subject to their stated validity period, scope, assumptions and payment terms.", "Work begins only after written acceptance and any required deposit or materials are received.", "Changes to drawings, quantities, materials or finishing requirements may affect price and delivery."] },
  { title: "Customer responsibilities", paragraphs: ["You are responsible for providing accurate dimensions, drawings, specifications, intended use and other information needed to assess the work. You must have permission to share any files, designs or personal information submitted to us."] },
  { title: "Quality and tolerances", paragraphs: ["Our work is performed against the specifications agreed in writing. Finish appearance, colour and texture may vary within normal manufacturing and material tolerances. Any specific inspection, testing or certification requirement must be agreed before production."] },
  { title: "Intellectual property", paragraphs: ["The website design, text, graphics, branding and original media belong to PowerCoat Engineering or their respective licensors and may not be copied, republished or commercially used without permission. Customer-owned drawings and project materials remain subject to the rights agreed for that project."] },
  { title: "Liability and external links", paragraphs: ["We aim to keep this website accurate and available, but do not guarantee uninterrupted access or that every item is error-free. To the extent permitted by law, PowerCoat Engineering is not liable for indirect loss arising solely from website use. Third-party links are provided for convenience and remain outside our control."] },
  { title: "Changes and governing law", paragraphs: ["We may update these terms when our website, services or legal requirements change. Updated terms take effect when published here. These website terms are governed by the applicable laws of Pakistan, subject to any separate written project agreement."] },
  { title: "Contact", paragraphs: ["Questions about these terms can be sent to powercoatengineering@gmail.com or discussed with our team at +92 313 2766359."] },
];

export default function TermsPage() {
  return <LegalPage eyebrow="Website terms" title="Terms & Conditions" intro="Straightforward terms for using our website and starting a project with our team." updated="29 July 2026" sections={sections} />;
}
