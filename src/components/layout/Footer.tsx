import Link from "next/link";
import { Mail } from "lucide-react";
import { COMPANY, PRODUCTS, SERVICES } from "@/lib/site";
import Logo from "@/components/layout/Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo />
            <p>{COMPANY.tagline} AI products and engineering for UAE businesses, built in {COMPANY.location}.</p>
            <span className="pill pill--indigo">{COMPANY.licenceShort}</span>
          </div>

          <div className="footer__col">
            <h2>Products</h2>
            <ul>
              <li><a href={PRODUCTS.funnl.url} target="_blank" rel="noopener noreferrer">{PRODUCTS.funnl.name}</a></li>
              <li><a href={PRODUCTS.sprintx.url} target="_blank" rel="noopener noreferrer">{PRODUCTS.sprintx.name}</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h2>Services</h2>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.id}><Link href={`/#${s.id}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h2>Company</h2>
            <ul>
              <li><Link href="/#about">About</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/#faq">FAQ</Link></li>
              <li><Link href="/#contact">Contact</Link></li>
              <li><Link href="/privacy">Privacy policy</Link></li>
              <li><Link href="/terms">Terms of service</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h2>Connect</h2>
            <div className="footer__social">
              <a href={COMPANY.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href={`mailto:${COMPANY.email}`} aria-label="Email"><Mail size={16} /></a>
            </div>
            <ul>
              <li><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
              <li><span className="small muted">{COMPANY.hours}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {COMPANY.legalName}. All rights reserved.</span>
          <span>Licensed in {COMPANY.licence} · Operating from {COMPANY.location}</span>
        </div>
      </div>
    </footer>
  );
}

function LinkedInIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
