import { getBrowserSupabase } from './client'

export const BUCKET = 'product-images'

export async function uploadImage(file: File) {
  const supabase = getBrowserSupabase()
  const ext = file.name.split('.').pop()
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, { upsert: true })
  if (error) throw error
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)
  return data.publicUrl
}

export async function deleteImage(url: string) {
  if (!url) return
  const path = url.split(`/${BUCKET}/`)[1]
  if (path) await getBrowserSupabase().storage.from(BUCKET).remove([path])
}
