import { PHONE_DISPLAY, PHONE_TEL, whatsappHref } from '@/lib/site'

/**
 * Sticky call/WhatsApp bar for inner templates (services, districts, state
 * hubs) so the enquiry action stays reachable on long mobile pages.
 * Plain tel:/wa.me anchors — existing analytics click tracking applies.
 */
export default function StickyContactCta({ context }: { context: string }) {
  return (
    <>
      <div className="sticky-cta-spacer" aria-hidden="true" />
      <nav className="sticky-cta" aria-label="Call or WhatsApp OSL Waterproofing">
        <a className="sticky-cta-call clickable" href={PHONE_TEL}>
          Call {PHONE_DISPLAY}
        </a>
        <a
          className="sticky-cta-wa clickable"
          href={whatsappHref(context)}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp enquiry
        </a>
      </nav>
    </>
  )
}
