import { googleProfileUrl } from "./seo";
import { reviewCite, reviewQuote } from "./site-links";

export default function ReviewQuote({ estimateHref = "/#estimate" }: { estimateHref?: string }) {
  return (
    <section className="customer-review section">
      <p className="eyebrow">Reviews</p>
      <h2>What our customers say</h2>
      <p className="review-sub">Real reviews from our Google Business Profile.</p>
      <blockquote className="review-quote">{reviewQuote}</blockquote>
      <p className="review-cite">{reviewCite}</p>
      <div className="review-actions">
        <a className="button navy" href={googleProfileUrl} rel="noopener noreferrer">Read all our Google reviews</a>
        <a className="button spectrum" href={estimateHref}>Free written estimate <span>↗</span></a>
      </div>
    </section>
  );
}
