const items = [
  ["Licensed in Arizona", "ROC #368973"],
  ["Free written estimates", "before any work starts"],
  ["Two finish coats", "on every exterior repaint"],
  ["Thorough prep", "cleaning, repairs, caulking, masking"],
  ["Bonded and insured", "Licensed, bonded and insured"],
  ["EPA lead-safe certified", "Lead-safe work practices"],
] as const;

export default function TrustStrip({ includeWarranty = false }: { includeWarranty?: boolean }) {
  const rows = includeWarranty
    ? [...items, ["Up to an 8-Year Workmanship Warranty", "Package and covered-surface eligibility apply."] as const]
    : items;

  return (
    <section className="trust-strip" aria-label="What to expect">
      {rows.map(([title, detail]) => (
        <div key={title}><strong>{title}</strong><span>{detail}</span></div>
      ))}
    </section>
  );
}
