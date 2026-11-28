import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main-content" className="container nf">
      <div>
        <h1 className="text-grad">404</h1>
        <h2 style={{ marginBottom: 12 }}>That page doesn&apos;t exist</h2>
        <p style={{ marginBottom: 28, fontSize: 17 }}>The link may be out of date, or the page may have moved.</p>
        <Link href="/" className="btn btn--primary"><ArrowLeft className="icon" /> Back to the homepage</Link>
      </div>
    </main>
  );
}
