import { NextResponse } from 'next/server'
import { getPublicWriteSupabase, hasServerSupabaseEnv } from '@/lib/supabase/server'
import { hasHoneypot, validateInquiry } from '@/utils/inquiry'
import { notifyOwnerOfInquiry } from '@/lib/inquiry-notify'

// Public form endpoint. Validation runs on the server too; the browser check is only a convenience.
export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 })
  }

  if (typeof body !== 'object' || body === null) {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 })
  }

  const input = body as Record<string, unknown>

  // Honeypot field: silently accept so bots get no signal.
  if (hasHoneypot(input)) return NextResponse.json({ ok: true })

  const result = validateInquiry(input)
  if (!result.ok || !result.value) {
    return NextResponse.json(
      { ok: false, error: 'Please check the form fields.', errors: result.errors },
      { status: 400 },
    )
  }

  if (!hasServerSupabaseEnv()) {
    return NextResponse.json(
      { ok: false, error: 'Message service is not configured. Please call or WhatsApp us.' },
      { status: 503 },
    )
  }

  try {
    const { error } = await getPublicWriteSupabase()
      .from('inquiries')
      .insert({
        name: result.value.name,
        phone: result.value.phone,
        email: result.value.email || null,
        service: result.value.service || null,
        message: result.value.message,
      })

    if (error) {
      console.error('Inquiry insert failed:', error.message)
      return NextResponse.json(
        { ok: false, error: 'Failed to send message. Please try again or call us.' },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error('Inquiry insert failed:', error)
    return NextResponse.json(
      { ok: false, error: 'Failed to send message. Please try again or call us.' },
      { status: 500 },
    )
  }

  // Owner notification (WhatsApp webhook / optional email). Env-gated and
  // fail-safe: never blocks or fails the customer's enquiry.
  await notifyOwnerOfInquiry({
    name: result.value.name,
    phone: result.value.phone,
    email: result.value.email,
    service: result.value.service,
    location: result.value.location,
    enquiryType: result.value.enquiryType,
    message: result.value.message,
    leadSource: result.value.leadSource,
    attribution: result.value.attribution,
  })

  return NextResponse.json({ ok: true })
}
