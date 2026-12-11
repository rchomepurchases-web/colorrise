import type { Metadata } from "next";
import Link from "next/link";
import CallbackForm from "./CallbackForm";
import "./free-estimate.css";
import { businessEmail, businessName, businessPhoneDisplay, businessPhoneTel, safeJsonLd, siteUrl } from "../seo";
import { reviewCite, reviewQuote } from "../site-links";

const title = "Free Written Painting Estimate | Color Rise Coatings";
const description = "Phoenix-area painting with thorough prep, two finish coats on exterior repaints and a clear written estimate. Licensed ROC #368973. Call or text (602) 962-7619.";
const socialDescription = "Thorough prep, two finish coats on exterior repaints, and a clear written estimate. Licensed, bonded and insured. Call or text (602) 962-7619.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: true },
  alternates: { canonical: "/free-estimate" },
  openGraph: {
    type: "website",
    url: "/free-estimate",
    title,
    description: socialDescription,
    images: [{ url: "/free-estimate-og.jpg", width: 1200, height: 630, alt: "Free written painting estimate from Color Rise Coatings" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: socialDescription,
    images: ["/free-estimate-og.jpg"],
  },
};

const photos = [
  ["wide", "/photos/exterior-siding-and-fascia.jpg", "Freshly painted light exterior wall and dark fascia", "Exterior: painted wall and fascia"],
  ["", "/photos/white-upper-cabinets.jpg", "White painted upper kitchen cabinets with recessed-panel doors", "Cabinets: white uppers"],
  ["", "/photos/interior-door-gray-floor.jpg", "Interior room with freshly painted light green walls, a white door and gray wood-look flooring", "Interior: walls and door"],
  ["", "/photos/slat-accent-wall.jpg", "Wood slat accent wall finished in a warm brown tone", "Slat accent wall"],
  ["", "/photos/interior-two-windows-gray-floor.jpg", "Interior room with light painted walls and two windows", "Interior: walls and windows"],
  ["", "/photos/exterior-white-block-wall.jpg", "Freshly painted light exterior wall with dark fascia", "Exterior: painted wall"],
  ["", "/photos/interior-window-gray-floor.jpg", "Interior corner with light painted walls, a window and white baseboards", "Interior: walls and trim"],
] as const;

const services = [
  ["/services/interior-painting", "Interior painting", "Walls, ceilings, trim, doors and accent walls."],
  ["/services/exterior-painting", "Exterior painting", "Stucco, siding, trim, doors and block walls. Two finish coats on repaints."],
  ["/services/cabinet-refinishing", "Cabinet refinishing", "Kitchen cabinets and built-ins."],
  ["/services/epoxy-floor-coatings", "Garage floor coatings", "Epoxy and concrete floor coatings."],
  ["/services/commercial-painting", "Commercial painting", "Offices and small business spaces, planned around your property."],
] as const;

const chips: { label: string; href?: string }[] = [
  { label: "Phoenix", href: "/service-areas/phoenix-az" },
  { label: "Scottsdale", href: "/service-areas/scottsdale-az" },
  { label: "Chandler", href: "/service-areas/chandler-az" },
  { label: "Gilbert", href: "/service-areas/gilbert-az" },
  { label: "Mesa", href: "/service-areas/mesa-az" },
  { label: "Tempe", href: "/service-areas/tempe-az" },
  { label: "Queen Creek", href: "/service-areas/queen-creek-az" },
  { label: "Paradise Valley", href: "/service-areas/paradise-valley-az" },
  { label: "Arcadia", href: "/service-areas/arcadia-phoenix-az" },
  { label: "Ahwatukee", href: "/service-areas/ahwatukee-az" },
  { label: "Peoria" },
  { label: "Glendale" },
  { label: "Goodyear" },
  { label: "Avondale" },
];

const neighborhoods = [
  ["Phoenix", "Biltmore, North Phoenix, Central Phoenix, Desert Ridge"],
  ["Scottsdale", "North Scottsdale, McCormick Ranch, Gainey Ranch, Old Town Scottsdale, DC Ranch, McDowell Mountain Ranch"],
  ["Chandler", "Ocotillo, Fulton Ranch, Downtown Chandler, Sun Groves, Cooper Commons, Chandler Heights"],
  ["Gilbert", "Agritopia, Power Ranch, Val Vista Lakes, Seville, Morrison Ranch, The Islands"],
  ["Mesa", "Dobson Ranch, Las Sendas, Red Mountain Ranch, Eastmark, Alta Mesa, Mountain Bridge"],
  ["Tempe", "South Tempe, Warner Ranch, The Lakes, Broadmor, Daley Park, Tempe Gardens"],
  ["Queen Creek", "Ironwood Crossing, Montelena, Hastings Farms, Queen Creek Station, Sossaman Estates"],
] as const;

const faqs = [
  ["Is the estimate free?", "Yes. We contact you, set up a time to see the project, and give you a clear written estimate. There's no instant online price, because the cost depends on the surfaces, the prep and the scope."],
  ["How many coats do you apply on an exterior repaint?", "Two complete finish coats, after the prep the surface needs. Primer doesn't count as a finish coat."],
  ["Are you licensed?", "Yes. Color Rise Coatings is licensed in Arizona, ROC #368973, and is bonded and insured. We're also EPA lead-safe certified."],
  ["Can you work with my HOA's colors?", "Yes. Send your approved palette or HOA paperwork and we can write the estimate around the permitted colors."],
  ["What does the written estimate include?", "The included surfaces, the preparation, the coating system and any exclusions, so you know what's included before work begins."],
] as const;

function PhoneIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>;
}

export default async function FreeEstimatePage({ searchParams }: { searchParams: Promise<{ sent?: string; error?: string }> }) {
  const query = await searchParams;
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Free Written Painting Estimate",
    url: `${siteUrl}/free-estimate`,
    isPartOf: { "@id": `${siteUrl}/#business` },
    about: { "@id": `${siteUrl}/#business` },
  };

  return (
    <div className="lp">
      <link rel="preload" as="image" href="/photos/exterior-siding-and-fascia.jpg" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
      <header className="top">
        <Link className="logo" href="/" aria-label={`${businessName} home`}><img src="/logo-trim.png" alt={businessName} width={999} height={626} /></Link>
        <a className="top-call" href={`tel:${businessPhoneTel}`} data-track="call_header"><PhoneIcon />{businessPhoneDisplay}</a>
      </header>
      <main>
        <div className="hero-wrap" id="top">
          <section className="hero" aria-labelledby="hero-h">
            <div className="hero-inner">
              <div>
                <p className="eyebrow light">Residential &amp; commercial painting</p>
                <h1 id="hero-h">Painting done right, starting with <em>thorough prep.</em></h1>
                <p className="lede">Two finish coats on exterior repaints and a clear written estimate before any work begins.</p>
                <div className="hero-actions">
                  <a className="btn spectrum" href={`tel:${businessPhoneTel}`} data-track="call_hero">Call or text {businessPhoneDisplay}</a>
                  <a className="btn ghost" href="#callback" data-track="form_hero">Request a callback <span className="arr">↓</span></a>
                </div>
                <p className="hero-note"><b>Free written estimates</b> across the Phoenix metro</p>
              </div>
              <figure className="hero-card">
                <img src="/photos/exterior-white-block-wall.jpg" alt="Freshly painted light exterior wall with dark fascia, with a window masked for painting" width={720} height={960} />
              </figure>
            </div>
          </section>
        </div>

        <section className="trust" aria-label="Licensing and credentials">
          <div><strong>Licensed in Arizona</strong><span>AZ ROC #368973</span></div>
          <div><strong>Bonded and insured</strong><span>Licensed, bonded and insured</span></div>
          <div><strong>EPA lead-safe certified</strong><span>Lead-safe work practices</span></div>
          <div><strong>Serving since 2021</strong><span>Color Rise Coatings LLC</span></div>
        </section>

        <section className="section" id="how">
          <p className="eyebrow">How we work</p>
          <h2>Three steps to a <em>clear</em> estimate.</h2>
          <p className="sub">No instant online pricing. We look at the actual surfaces, then put the scope in writing.</p>
          <div className="steps">
            <div className="step"><span className="num">01</span><h3>Tell us about your project</h3><p>Call or text {businessPhoneDisplay}, or send the short form. Photos are optional and help us understand the job.</p></div>
            <div className="step"><span className="num">02</span><h3>We visit and write it up</h3><p>We look at the surfaces and the prep they need, then give you a clear written estimate that shows what&apos;s included.</p></div>
            <div className="step"><span className="num">03</span><h3>We prep, then paint</h3><p>Cleaning, repairs, caulking and masking come first. Exterior repaints get two finish coats, and we walk the finished work with you.</p></div>
          </div>
        </section>

        <section className="section alt" id="work">
          <p className="eyebrow">Our work</p>
          <h2>Recent <em>projects.</em></h2>
          <p className="sub">Real photos from Color Rise Coatings jobs.</p>
          <div className="gallery">
            {photos.map(([wide, src, alt, caption]) => (
              <figure className={wide} key={src}><img src={src} alt={alt} /><figcaption>{caption}</figcaption></figure>
            ))}
          </div>
        </section>

        <section className="section" id="services">
          <p className="eyebrow">Services</p>
          <h2>What we <em>paint.</em></h2>
          <p className="sub">Homes and commercial properties across the Phoenix area.</p>
          <div className="svc">
            {services.map(([href, name, line]) => (
              <Link key={href} href={href}><div><h3>{name}</h3><p>{line}</p></div><span className="arr">↗</span></Link>
            ))}
          </div>
        </section>

        <section className="section form-sec" id="callback">
          <div className="form-grid">
            <div>
              <p className="eyebrow light">Free written estimate</p>
              <h2>Request a callback or an <em>estimate visit.</em></h2>
              <p className="sub">Tell us what needs painting and we&apos;ll contact you to talk through the project and set up a time to see it. Then you get a clear written estimate.</p>
              <p className="form-call">Prefer to talk now? Call or text <a href={`tel:${businessPhoneTel}`} data-track="call_form">{businessPhoneDisplay}</a>.</p>
            </div>
            <CallbackForm initialSent={query.sent === "1"} initialError={Boolean(query.error)} />
          </div>
        </section>

        <section className="section" id="areas">
          <p className="eyebrow">Areas we serve</p>
          <h2>Across the <em>Phoenix metro.</em></h2>
          <p className="sub">Licensed painters serving these communities.</p>
          <ul className="chips">
            {chips.map((chip) => <li key={chip.label}>{chip.href ? <Link href={chip.href}>{chip.label}</Link> : <span>{chip.label}</span>}</li>)}
          </ul>
          <div className="areas-nb">
            <p className="nb-label">Neighborhoods and communities we serve</p>
            {neighborhoods.map(([city, names]) => <p key={city}><b>{city}:</b> {names}</p>)}
          </div>
          <p className="areas-more">Not sure if we cover your area? Call or text <a href={`tel:${businessPhoneTel}`} data-track="call_areas" style={{ fontWeight: 800, borderBottom: "2px solid var(--orange)" }}>{businessPhoneDisplay}</a>.</p>
        </section>

        <section className="section alt" id="reviews">
          <p className="eyebrow">Reviews</p>
          <h2>What our customers <em>say.</em></h2>
          <div className="review">
            <blockquote>{reviewQuote}</blockquote>
            <cite>{reviewCite}</cite>
          </div>
        </section>

        <section className="section faq" id="faq">
          <p className="eyebrow">Good to know</p>
          <h2>Questions, answered <em>clearly.</em></h2>
          <p className="sub">Good contractors should make it easy to understand what you&apos;re buying.</p>
          <div>
            {faqs.map(([question, answer], index) => (
              <details key={question} open={index === 0}><summary>{question}<span>+</span></summary><p>{answer}</p></details>
            ))}
          </div>
        </section>

        <section className="final">
          <h2>Ready for a <em>color rise?</em></h2>
          <p>Call or text us, or request a callback for your free written estimate.</p>
          <div className="acts">
            <a className="btn navy" href={`tel:${businessPhoneTel}`} data-track="call_final">Call or text {businessPhoneDisplay}</a>
            <a className="btn ghost" href="#callback" data-track="form_final">Request a callback</a>
          </div>
        </section>
      </main>
      <footer>
        <img src="/mascot.png" alt="Color Rise Coatings mascot" />
        <div>
          <p>Color Rise Coatings LLC · Arizona ROC #368973 · Licensed, bonded and insured</p>
          <p><a className="ph" href={`tel:${businessPhoneTel}`} data-track="call_footer">{businessPhoneDisplay}</a> · <a href={`mailto:${businessEmail}`}>{businessEmail}</a></p>
          <p>© {new Date().getFullYear()} Color Rise Coatings. All rights reserved.</p>
        </div>
        <div className="fl"><Link href="/">Main website</Link><Link href="/service-areas">Service Areas</Link><Link href="/privacy-policy">Privacy Policy</Link></div>
      </footer>
      <nav className="sticky" aria-label="Quick contact">
        <a className="s-call" href={`tel:${businessPhoneTel}`} data-track="call_sticky"><PhoneIcon />Call</a>
        <a className="s-text" href={`sms:${businessPhoneTel}`} data-track="text_sticky">Text</a>
        <a className="s-form" href="#callback" data-track="form_sticky">Free estimate</a>
      </nav>
    </div>
  );
}
