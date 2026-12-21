'use client'

import { createBrowserClient } from '@supabase/ssr'
import type { SupabaseClient } from '@supabase/supabase-js'

let browserClient: SupabaseClient | null = null

function requirePublicEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) {
    throw new Error(
      'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. Add them to .env.local.'
    )
  }
  return { url, key }
}

// Create the browser client lazily so builds without local credentials still succeed.
export function getBrowserSupabase(): SupabaseClient {
  if (!browserClient) {
    const { url, key } = requirePublicEnv()
    browserClient = createBrowserClient(url, key)
  }
  return browserClient
}
