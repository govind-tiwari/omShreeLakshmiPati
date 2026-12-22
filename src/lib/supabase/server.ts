import { createServerClient } from '@supabase/ssr'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'

function requireServerEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) {
    throw new Error(
      'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. Add them to .env.local.'
    )
  }
  return { url, key }
}

export async function getServerSupabase(): Promise<SupabaseClient> {
  const { url, key } = requireServerEnv()
  const store = await cookies()

  return createServerClient(url, key, {
    cookies: {
      getAll: () => store.getAll(),
      // Public reads do not write session cookies. Admin auth runs in the browser.
      setAll: () => {},
    },
  })
}

export function hasServerSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY
  return Boolean(url && key)
}

// Read-only anonymous client for Server Components, sitemap and robots. No session
// cookies, so public pages stay cacheable and statically generatable.
export function getPublicSupabase() {
  const { url, key } = requireServerEnv()
  return createServerClient(url, key, {
    cookies: { getAll: () => [], setAll: () => {} },
    global: {
      // Public content is cached for 5 minutes; published changes reach HTML and sitemap automatically.
      fetch: (input, init) => fetch(input, { ...init, next: { revalidate: 300 } }),
    },
  })
}

// Anonymous write client for public inquiry inserts. No cookies and no ISR cache.
export function getPublicWriteSupabase(): SupabaseClient {
  const { url, key } = requireServerEnv()
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
