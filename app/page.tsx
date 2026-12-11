import LeadForm from "./LeadForm";
import ReviewQuote from "./ReviewQuote";
import SiteFooter from "./SiteFooter";
import TrustStrip from "./TrustStrip";
import { safeJsonLd } from "./seo";
import { coverageCities } from "./site-links";

const projects = [
  { title: "Interior painting", tag: "Homes & living spaces", cls: "project-one", href: "/services/interior-painting" },
  { title: "Exterior painting", tag: "Built for Arizona", cls: "project-two", href: "/services/exterior-painting" },
  { title: "Cabinet refinishing", tag: "Kitchens & built-ins", cls: "project-three", href: "/services/cabinet-refinishing" },
  { title: "Epoxy floor coatings", tag: "Garages & concrete", cls: "project-four", href: "/services/epoxy-floor-coatings" },
];

const standard = [
  ["01", "Detailed consultation", "We inspect the surfaces, measure the project, identify preparation needs, and learn what matters most to you."],
  ["02", "Clear written project plan", "Your proposal defines included surfaces, preparation, products, exclusions, warranty terms, and investment before work begins."],
  ["03", "Professional preparation", "Protection, cleaning, scraping, sanding, repairs, caulking, and priming are completed as required by the written scope."],
  ["04", "Premium application & communication", "Professional coating application is paired with an orderly jobsite and clear project communication."],
  ["05", "Final quality walkthrough", "We review the completed work against the written scope with you, address agreed punch-list items, clean up, and close out the project properly."],
];

const faqs = [
  ["How much does exterior painting cost in Phoenix?", "Price depends on paintable area, access, surface condition, preparation, number of colors, coating system, and included surfaces. We inspect the property and provide a written proposal instead of relying on a vague one-size-fits-all price."],
  ["How long should exterior paint last in Arizona?", "Service life varies with sun exposure, color, substrate, preparation, previous coatings, and product quality. Arizona UV and heat are demanding, so preparation and coating selection matter."],
  ["Do you repair stucco cracks before painting?", "Minor non-structural crack and surface preparation can be included in the written scope. Structural movement or extensive repairs may require a specialist."],
  ["Do you pressure wash before exterior painting?", "Exterior surfaces are cleaned as appropriate for the substrate and condition. The exact cleaning and preparation method is defined for the project rather than applied blindly to every surface."],
  ["What paint brands do you use?", "We work with professional Sherwin-Williams and Dunn-Edwards coating systems selected for the surface, exposure, and project requirements."],
  ["What are Essential, Signature & Premier options?", "Our exterior Essential, Signature, and Premier packages include identical top-level preparation, specified repairs, two complete finish coats, property protection, quality inspection, cleanup, and agreed punch-list completion. Only the paint product and limited workmanship warranty differ. Your proposal shows each option’s price and surface-specific warranty terms."],
  ["Do you offer a workmanship warranty?", "Yes. Eligible projects include a 3-year Essential, 5-year Signature, or up to 8-year Premier limited workmanship warranty. The term depends on the selected package and covered surface. Your written proposal and warranty identify the applicable term, eligibility requirements, conditions, and exclusions."],
  ["Do you offer financing?", "Yes. Financing available. Contact us to discuss available options and qualification requirements."],
  ["What is included in my estimate?", "Your written proposal identifies the included surfaces, preparation, coating system, exclusions, and project-specific terms so you know what you are buying before work begins."],
];

export default function Home() {
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) };

  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />

    <section className="hero" id="home">
      <header className="nav-shell"><a className="brand" href="#home" aria-label="Color Rise Coatings home"><img src="/Logo - Colorrise - Trans (1080 x 1080 px).png?v=transparent-20260808" alt="Color Rise Coatings" /></a><nav aria-label="Main navigation"><a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="/service-areas">Service Areas</a></nav><a className="nav-cta" href="#estimate">Free estimate <span>↗</span></a></header>
      <div className="hero-copy"><p className="eyebrow light">Residential &amp; Commercial Painting</p><h1>Arizona Painting and Coating<br />Done to a <em>Higher Standard</em></h1><p className="hero-lede">Clear scope. Serious preparation. Premium coatings. A professional process from estimate to final walkthrough.</p><div className="hero-actions"><a className="button spectrum" href="#estimate">Get a free estimate <span>↗</span></a><a className="text-link" href="tel:+16029627619">(602) 962-7619</a></div><p style={{fontSize:"14px",color:"#fff",marginTop:"18px"}}>Arizona ROC #368973</p></div>
      <div className="hero-mascot" aria-hidden="true"><img src="/mascot 1254 x 1254.png" alt="" /></div><div className="hero-stamp financing-stamp"><b style={{ color: "var(--gold)" }}>Financing available</b></div>
    </section>

    <TrustStrip includeWarranty />

    <section className="service-ticker" aria-label="Color Rise services"><div className="ticker-label">What we color</div><div className="ticker-window"><div className="ticker-track">{[0,1].map(group => <div className="ticker-group" aria-hidden={group===1} key={group}><span>Interior</span><i className="dot orange"/><span>Exterior</span><i className="dot gold"/><span>Cabinets</span><i className="dot teal"/><span>Epoxy</span><i className="dot blue"/></div>)}</div></div></section>
    <section className="paint-brands"><p>Professional coatings from brands homeowners trust</p><div><strong>Sherwin-Williams</strong><span/><strong>Dunn-Edwards</strong></div></section>
    <section className="about section" id="about"><div className="about-image image-panel" role="img" aria-label="Interior room with freshly painted light green walls, a white door and gray wood-look flooring"/><div className="about-copy"><p className="eyebrow">About Color Rise</p><h2>Built from experience.<br/><em>Raised to a higher standard.</em></h2><p>Color Rise Coatings was built from firsthand experience with both sides of the painting industry.</p><p>Our connection to the trade started early, working in painting and learning the fundamentals of the craft. Over time, that developed into a genuine appreciation for what paint can do—from experimenting with colors, finishes, and textures to seeing how the right combination can completely transform a property.</p><p>Years of experience in the Arizona real estate market also gave us a different perspective: the customer’s. We’ve experienced many of the same frustrations homeowners face when hiring contractors—missed commitments, unexpected price changes, poor communication, and workmanship that didn’t meet expectations. We knew the experience could be better.</p><p>Color Rise brings those perspectives together: <strong>a genuine appreciation for the craft and an understanding of what customers should expect from a professional contractor.</strong></p><p>But delivering that experience takes more than one person. Great companies are built by great teams working to the same standard. That’s why we’re building Color Rise around clear processes, skilled people, accountability, and a consistent customer experience—from the person answering the phone to the estimator at your home to the crew completing the project.</p><p>Our standard is straightforward: show up when we say we will. Provide a clear scope and price before work begins. Take preparation seriously. Communicate throughout the project. Respect the customer’s property. And stand behind our workmanship.</p><p>That philosophy is the foundation of Color Rise Coatings and the meaning behind our promise: <strong>A Higher Standard of Painting.</strong></p><p>Because a great paint job isn’t only about how the property looks when we’re finished. <strong>It’s about the standard we maintain getting there.</strong></p><a className="button navy" href="#estimate">Get a free estimate <span>↗</span></a></div></section>

    <section className="projects section" id="services"><div className="section-heading"><div><p className="eyebrow light">Painting services</p><h2>The right process<br/>for <em>every surface.</em></h2></div><p>Explore the preparation, products, and process behind each Color Rise service.</p></div><div className="project-grid">{projects.map(p => <a className={`project-card ${p.cls}`} href={p.href} key={p.title}><div className="project-meta"><span>{p.tag}</span><h3>{p.title} <small>↗</small></h3></div></a>)}</div><p className="exterior-city-links">See exterior painting in <a href="/service-areas/phoenix-az">Phoenix</a>, <a href="/service-areas/scottsdale-az">Scottsdale</a> and <a href="/service-areas/chandler-az">Chandler</a>.</p><div className="commercial-service-link"><div><p className="eyebrow light">Commercial properties</p><h3>Painting planned around your property and operations.</h3></div><a className="button spectrum" href="/services/commercial-painting">Explore commercial painting <span>↗</span></a></div></section>

    <section className="process section"><div className="process-intro"><p className="eyebrow">The Color Rise Standard</p><h2>A higher standard<br/><em>should be measurable.</em></h2><p>Every Color Rise project follows a company-led process, from a documented scope and preparation standards to project oversight and a final homeowner walkthrough. Clear checkpoints help our crews work to the same standard on every job.</p><img src="/photos/interior-window-gray-floor.jpg" alt="Interior corner with light painted walls, a window and white baseboards"/></div><ol>{standard.map(([n,title,text]) => <li key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol></section>

    <section className="testimonial section"><p className="eyebrow light">Built for Arizona</p><blockquote>Extreme UV. Intense heat.<br/><em>Preparation matters here.</em></blockquote><p style={{fontSize:"16px",letterSpacing:0,textTransform:"none",lineHeight:1.7,maxWidth:"850px",margin:"0 auto 30px"}}>Arizona exteriors face fading, chalking, cracking, failed sealants, dust, and severe sun exposure. We inspect the substrate first, define the preparation in writing, and select professional coating systems around the actual surface and exposure—not a generic paint package.</p><a className="button spectrum" href="/services/exterior-painting">Explore Arizona exterior painting <span>↗</span></a></section>

    <section className="services section estimate-process"><div className="section-heading"><div><p className="eyebrow">Your estimate</p><h2>Your project. Your options.<br/><em>Your choice.</em></h2></div><p>Every exterior package includes identical top-level preparation, specified repairs, two complete finish coats, property protection, quality inspection, cleanup, and agreed punch-list completion. Only paint product and warranty differ.</p></div><div className="service-grid">
      <article className="service-card interior"><span className="service-number">ESSENTIAL</span><div><h3>Essential</h3><p>The same top-level preparation and two complete finish coats included in every exterior package, with the specified Essential paint product and a 3-year limited workmanship warranty on eligible covered surfaces.</p></div></article>
      <article className="service-card exterior"><span className="service-number">SIGNATURE</span><div><h3>Signature <small>— Most Popular</small></h3><p>The same top-level preparation and two complete finish coats included in every exterior package, with the specified Signature paint product and a 5-year limited workmanship warranty on eligible covered surfaces.</p></div></article>
      <article className="service-card cabinets"><span className="service-number">PREMIER</span><div><h3>Premier</h3><p>The same top-level preparation and two complete finish coats included in every exterior package, with the specified Premier paint product and up to an 8-year limited workmanship warranty on eligible covered surfaces.</p></div></article>
      <article className="service-card epoxy"><span className="service-number">COMPARE</span><div><h3>Paint. Warranty. Investment.</h3><p>Compare paint products, surface-specific warranty terms, and prices side-by-side. The included preparation, repairs, two finish coats, protection, inspection, cleanup, and punch-list standard stay the same.</p></div></article>
    </div><p className="warranty-qualifier">Warranty length depends on the selected package and covered surface. See the written warranty for eligibility, terms, and exclusions.</p><div className="process-estimate-cta"><a className="button navy" href="#estimate">Get my free estimate <span>↗</span></a><small>Financing available</small></div></section>

    <ReviewQuote />

    <section className="faq section"><div className="faq-intro-column"><p className="eyebrow">Good to know</p><h2>Questions worth<br/><em>answering clearly.</em></h2><p className="faq-intro">Good contractors should make it easier to understand what you are buying.</p><a className="text-link dark" href="#estimate">Ask us anything →</a><img src="/photos/interior-two-windows-gray-floor.jpg" alt="Interior room with light painted walls and two windows"/></div><div>{faqs.map((f,i) => <details key={f[0]} open={i===0}><summary>{f[0]}<span>+</span></summary><p>{f[1]}</p></details>)}</div></section>

    <section className="section areas-home" id="areas"><p className="eyebrow">Areas we serve</p><h2>Painting across the <em>Phoenix metro.</em></h2><p>Licensed house painters serving these Phoenix-area communities.</p><div className="area-link-grid">{coverageCities.map((city) => <a key={city.slug} href={city.href}>{city.homepageAnchor}</a>)}<a href="/service-areas">See all service areas</a></div></section>

    <section className="estimate section" id="estimate"><div className="estimate-art"><p>Ready for a<br/><em>color rise?</em></p></div><div className="estimate-copy"><p className="eyebrow light">Free, no-pressure estimate</p><h2>Tell us about<br/>your project.</h2><p>Share the details below. We’ll contact you to discuss the scope and schedule an on-site estimate.</p><LeadForm /></div></section>
    <SiteFooter />
  </main>;
}
