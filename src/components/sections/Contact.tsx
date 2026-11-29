import { Clock, Mail, MapPin } from "lucide-react";
import ContactForm from "@/components/ui/ContactForm";
import { COMPANY } from "@/lib/site";
import Constellation from "@/components/ui/Constellation";

export default function Contact() {
  return (
    <section id="contact" className="section section--line" aria-labelledby="contact-title">
      <Constellation className="constellation constellation--faint" />
      <div className="container contact-grid">
        <div data-reveal>
          <p className="eyebrow">Get in touch</p>
          <h2 id="contact-title">
            Let&apos;s build <span className="text-grad">something great</span> together
          </h2>
          <p className="contact-intro">
            Whether you have a project in mind, want a demo of one of our products, or just want
            to talk through where AI fits in your business, we respond fast and we mean it.
          </p>

          <div className="contact-info">
            <a className="card" href={`mailto:${COMPANY.email}`}>
              <span className="icon-tile icon-tile--indigo" aria-hidden="true"><Mail size={18} /></span>
              <span><small>Email us directly</small><strong>{COMPANY.email}</strong></span>
            </a>
            <div className="card">
              <span className="icon-tile icon-tile--teal" aria-hidden="true"><MapPin size={18} /></span>
              <span><small>Where we are</small><strong>{COMPANY.location}</strong></span>
            </div>
            <div className="card">
              <span className="icon-tile icon-tile--indigo" aria-hidden="true"><Clock size={18} /></span>
              <span><small>Working hours</small><strong>{COMPANY.hours}</strong></span>
            </div>
          </div>

          <div className="response-badge">We reply {COMPANY.responseTime}</div>
        </div>

        <div className="card form-card" data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
          <h3>Send us a message</h3>
          <p>Tell us a little about what you need and we&apos;ll come back with next steps.</p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
