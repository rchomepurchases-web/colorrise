import Link from "next/link";
import { relatedServices, serviceAreaLinks } from "./site-links";

export default function WhereWePaint({ slug, serviceLabel }: { slug: string; serviceLabel: string }) {
  const related = relatedServices(slug);
  const areas = serviceAreaLinks(serviceLabel);

  return (
    <>
      <section className="section related-services">
        <p className="eyebrow">Related services</p>
        <h2>More ways we <em>paint.</em></h2>
        <div className="area-link-grid">
          {related.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </div>
      </section>
      <section className="section where-we-paint">
        <p className="eyebrow">Where we paint</p>
        <h2>{serviceLabel} across the <em>Phoenix metro.</em></h2>
        <div className="area-link-grid">
          {areas.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </div>
      </section>
    </>
  );
}
