'use client'

import { useMemo, useState } from 'react'
import { COST_RATES } from '@/lib/cost-rates'
import { WHATSAPP_NUMBER } from '@/lib/site'

const inr = (value: number) =>
  new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value)

export default function CostEstimator() {
  const [slug, setSlug] = useState(COST_RATES[0].slug)
  const [area, setArea] = useState('')

  const selected = COST_RATES.find((rate) => rate.slug === slug) ?? COST_RATES[0]
  const quantity = Number.parseFloat(area)
  const estimate =
    Number.isFinite(quantity) && quantity > 0 ? Math.round(quantity * selected.rate) : null

  const whatsappHref = useMemo(() => {
    const text =
      estimate !== null
        ? `Hello OSL Waterproofing, I want a quote for ${selected.service} in Patna. Approx ${quantity} ${selected.unit}, starting estimate ₹${inr(estimate)} (₹${selected.rate}/${selected.unit}). Please arrange a free site inspection.`
        : `Hello OSL Waterproofing, I want a quote for ${selected.service} in Patna (starting ₹${selected.rate}/${selected.unit}). Please arrange a free site inspection.`
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
  }, [estimate, quantity, selected])

  return (
    <div className="faq-item" style={{ maxWidth: 760 }}>
      <div style={{ display: 'grid', gap: '1rem' }}>
        <label>
          <span style={{ display: 'block', marginBottom: '.4rem', fontWeight: 600 }}>
            Service chunein
          </span>
          <select
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            style={{ width: '100%', padding: '.7rem', borderRadius: 8 }}
          >
            {COST_RATES.map((rate) => (
              <option key={rate.slug} value={rate.slug}>
                {rate.service} — {rate.unitLabel} se shuru
              </option>
            ))}
          </select>
        </label>
        <label>
          <span style={{ display: 'block', marginBottom: '.4rem', fontWeight: 600 }}>
            Area ({selected.unit})
          </span>
          <input
            type="number"
            min="0"
            inputMode="decimal"
            placeholder={selected.unit === 'sq ft' ? 'e.g. 1000' : 'e.g. 50'}
            value={area}
            onChange={(event) => setArea(event.target.value)}
            style={{ width: '100%', padding: '.7rem', borderRadius: 8 }}
          />
        </label>
        {estimate !== null ? (
          <p style={{ margin: 0 }}>
            Starting estimate: <strong>₹{inr(estimate)}</strong> ({quantity} {selected.unit} × ₹
            {selected.rate}). Ye sirf shuruaati estimate hai — material+labour generally included,
            GST extra. Final quote free site inspection ke baad milega.
          </p>
        ) : (
          <p style={{ margin: 0 }}>
            Area daalte hi starting estimate dikhega. Final quote hamesha site inspection ke baad
            diya jata hai.
          </p>
        )}
        <a className="btn btn-wa clickable" href={whatsappHref} target="_blank" rel="noreferrer">
          WhatsApp par free inspection book karein
        </a>
      </div>
    </div>
  )
}
