import Link from 'next/link'
import { COST_RATES } from '@/lib/cost-rates'
import { RATES_CONFIRMED_DATE } from '@/lib/site'

/**
 * Shared owner-confirmed starting-rates table (buyer-question rebuild).
 * Rates confirmed 23 December 2026; final quote after site inspection.
 */
export default function RatesTable({
  heading = 'Starting rates and quote terms',
  compact = false,
  locationLabel,
}: {
  heading?: string
  compact?: boolean
  locationLabel?: string
}) {
  return (
    <section className="blog-cta" aria-label="OSL starting rates and quote terms">
      <h2>{heading}</h2>
      <p>
        Rates confirmed: {RATES_CONFIRMED_DATE}. These are starting rates — material and labour
        are generally included, GST is extra, and the final quotation follows site inspection
        and remains valid for 15 days. Eligible projects receive written warranty terms; no
        warranty years are stated here. See the{' '}
        <Link href="/waterproofing-cost-in-patna">full rate list and cost estimator</Link> and{' '}
        <Link href="/blog/waterproofing-quote-compare-kaise-karein">quote checklist</Link>.
      </p>
      <div className="table-responsive">
        <table className="table">
          <caption>
            OSL Waterproofing starting rates{locationLabel ? ` in ${locationLabel}` : ''} —
            material and labour generally included, GST extra, final quote after inspection
          </caption>
          <thead>
            <tr>
              <th scope="col">Service</th>
              <th scope="col">Starting rate</th>
              <th scope="col">Unit</th>
              {!compact ? <th scope="col">Note</th> : null}
            </tr>
          </thead>
          <tbody>
            {COST_RATES.map((rate) => (
              <tr key={rate.slug}>
                <th scope="row">
                  {rate.serviceHref ? (
                    <Link href={rate.serviceHref}>
                      {rate.service}
                      {locationLabel ? ` in ${locationLabel}` : ''}
                    </Link>
                  ) : (
                    `${rate.service}${locationLabel ? ` in ${locationLabel}` : ''}`
                  )}
                  <br />
                  {rate.hindi}
                </th>
                <td>₹{rate.rate} se shuru</td>
                <td>per {rate.unit}</td>
                {!compact ? <td>{rate.note}</td> : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
