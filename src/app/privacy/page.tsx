import type { Metadata } from "next";
import LegalDoc, { type LegalSection } from "@/components/layout/LegalDoc";
import { COMPANY, PRODUCTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${COMPANY.name} collects, uses and protects personal data, in line with the UAE Personal Data Protection Law.`,
  alternates: { canonical: "/privacy" },
};

const SECTIONS: readonly LegalSection[] = [
  {
    title: "Who we are",
    body: `${COMPANY.legalName} ("we", "us") is licensed in ${COMPANY.licence} and operates from ${COMPANY.location}. We are the data controller for personal data collected through this website (zaimahtech.ae).`,
  },
  {
    title: "Data we collect",
    body: "We only collect what you give us or what is needed to run the site securely:",
    bullets: [
      "Contact form: your name, email address, company (optional), area of interest and message.",
      "AI chat assistant: the messages you type into the chat window.",
      "Technical data: standard server access logs (IP address, user agent, timestamps) used for security and abuse prevention.",
    ],
  },
  {
    title: "How we use it",
    body: "Contact details are used solely to respond to your enquiry and, where you have asked for it, to follow up about our services. Chat messages are used to generate a reply and to improve the assistant's accuracy. We do not sell, rent or share your data with third parties for their own marketing.",
  },
  {
    title: "Service providers",
    body: "To operate the site we rely on a small number of processors, each bound by their own data-processing terms:",
    bullets: [
      "Hosting: our servers run on Hetzner infrastructure in the EU.",
      "Email delivery: contact form submissions may be delivered to us via Resend.",
      "AI assistant: chat messages are processed by Anthropic to generate responses. Do not share sensitive personal information in the chat.",
      `Our products (${PRODUCTS.funnl.name}, ${PRODUCTS.sprintx.name}) have their own privacy terms and integrate with services such as the WhatsApp Business API (Meta) and GitHub.`,
    ],
  },
  {
    title: "Cookies and local storage",
    body: "This website does not use advertising or third-party analytics cookies. We store a single preference in your browser's local storage to remember your light or dark theme choice. It never leaves your device.",
  },
  {
    title: "Retention",
    body: `Contact enquiries are retained for up to 12 months after our last correspondence, or until you ask us to delete them. Chat transcripts are not stored by us beyond the current session. Server logs are rotated within 30 days. You can request earlier deletion by emailing ${COMPANY.email}.`,
  },
  {
    title: "Your rights under UAE PDPL",
    body: "We process personal data in accordance with Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (PDPL). You have the right to access, correct, restrict or request deletion of your personal data, and to object to processing. We respond to verified requests within 30 days.",
  },
  {
    title: "Security",
    body: "All traffic to this site is encrypted with TLS. Access to enquiry data is limited to the people who need it to respond to you. We apply rate limiting and spam protection to our forms and chat endpoints.",
  },
  {
    title: "Changes to this policy",
    body: "We may update this policy from time to time. The date at the top shows the latest revision. Material changes will be highlighted on this page.",
  },
];

export default function PrivacyPage() {
  return (
    <LegalDoc
      title="Privacy Policy"
      updated="28 November 2026"
      intro="We take your privacy seriously. This policy explains, in plain language, what data we collect, why we collect it, who processes it and how long we keep it."
      sections={SECTIONS}
      footerQuestion="Questions about this policy or a data request? Email"
    />
  );
}
