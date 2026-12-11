import Link from "next/link";
import { businessEmail, businessLicense, businessName, businessPhoneDisplay, businessPhoneTel, facebookUrl, googleProfileUrl } from "./seo";
import { coverageCities, footerServices } from "./site-links";

export default function SiteFooter({ contactHref = "/#estimate" }: { contactHref?: string }) {
  return (
    <footer className="site-footer">
      <Link className="site-footer-brand" href="/" aria-label={`${businessName} home`}>
        <img src="/mascot.png" alt="Color Rise Coatings mascot" />
      </Link>
      <div className="site-footer-id">
        <p>{businessName} LLC</p>
        <p>Arizona {businessLicense} · Licensed, bonded and insured</p>
        <p><a href={`tel:${businessPhoneTel}`} data-track="call_footer">{businessPhoneDisplay}</a> · <a href={`mailto:${businessEmail}`}>{businessEmail}</a></p>
        <p>© {new Date().getFullYear()} {businessName}. All rights reserved.</p>
      </div>
      <nav aria-label="Services">
        <strong>Services</strong>
        {footerServices.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <nav aria-label="Areas we serve">
        <strong>Areas we serve</strong>
        {coverageCities.map((city) => <Link key={city.slug} href={city.href}>{city.footerLabel}</Link>)}
      </nav>
      <nav aria-label="Company">
        <strong>Company</strong>
        <Link href="/">Home</Link>
        <Link href="/service-areas">Service Areas</Link>
        <Link href={contactHref}>Contact</Link>
        <Link href="/privacy-policy">Privacy Policy</Link>
        <a href={facebookUrl} rel="noopener noreferrer">Facebook</a>
        <a href={googleProfileUrl} rel="noopener noreferrer">Google</a>
      </nav>
    </footer>
  );
}
