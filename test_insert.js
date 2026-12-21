import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY

const supabase = createClient(supabaseUrl, supabaseKey)

async function testInsert() {
  const { data, error } = await supabase
    .from('inquiries')
    .insert([{ name: 'Test User', email: 'test@example.com', service: 'Test', message: 'Test message' }])
    .select()

  if (error) {
    console.error('Insert Error:', error)
  } else {
    console.log('Insert Success:', data)
  }
}

testInsert()
