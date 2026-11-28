import type { Metadata } from "next";
import LegalDoc, { type LegalSection } from "@/components/layout/LegalDoc";
import { COMPANY, PRODUCTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for the ${COMPANY.name} website, products and services.`,
  alternates: { canonical: "/terms" },
};

const SECTIONS: readonly LegalSection[] = [
  {
    title: "Acceptance of terms",
    body: `By accessing or using this website or any ${COMPANY.name} service, including ${PRODUCTS.funnl.name} and ${PRODUCTS.sprintx.name}, you agree to be bound by these Terms of Service. If you do not agree, please discontinue use.`,
  },
  {
    title: "Services",
    body: `${COMPANY.legalName} provides AI-powered software products, custom software development, IT consulting, web and hosting services, online training and digital marketing. The scope, deliverables and fees of any engagement are defined in a separate written agreement or order form, which takes precedence over these terms where they conflict.`,
  },
  {
    title: "Acceptable use",
    body: "You agree to use our services only for lawful purposes and in accordance with applicable UAE laws and regulations. You must not use our services to send unsolicited messages, commit fraud, infringe third-party rights, or attempt to disrupt or gain unauthorised access to our systems.",
  },
  {
    title: "AI assistant and automated content",
    body: "The chat assistant on this website generates responses automatically. It is provided for general information only, may be inaccurate, and does not constitute professional, legal or financial advice or a binding offer. Always confirm important details with us by email.",
  },
  {
    title: "Intellectual property",
    body: `All content, software, designs and materials on zaimahtech.ae and in our products are the intellectual property of ${COMPANY.legalName} or its licensors and are protected under UAE copyright law. You may not reproduce or distribute them without written permission.`,
  },
  {
    title: "Product terms",
    body: `Access to ${PRODUCTS.funnl.name} and ${PRODUCTS.sprintx.name} is subject to their own subscription agreements. Use of the WhatsApp Business API through ${PRODUCTS.funnl.name} is additionally subject to Meta's business terms. We are not responsible for changes to third-party platform policies.`,
  },
  {
    title: "Limitation of liability",
    body: `To the fullest extent permitted by UAE law, ${COMPANY.legalName} shall not be liable for any indirect, incidental or consequential loss arising from the use of our website or services. Our total aggregate liability in connection with any service shall not exceed the fees paid by you for that service in the three months preceding the claim.`,
  },
  {
    title: "Governing law",
    body: "These terms are governed by the federal laws of the United Arab Emirates. Any dispute shall be subject to the exclusive jurisdiction of the courts of Dubai, UAE.",
  },
  {
    title: "Changes to these terms",
    body: "We may update these terms from time to time. Continued use of our services after changes are published constitutes acceptance. Material changes affecting active customers will be communicated by email.",
  },
];

export default function TermsPage() {
  return (
    <LegalDoc
      title="Terms of Service"
      updated="28 November 2026"
      intro={`These terms govern your use of the ${COMPANY.name} website and services. Please read them carefully.`}
      sections={SECTIONS}
      footerQuestion="Questions about these terms? Email"
    />
  );
}
