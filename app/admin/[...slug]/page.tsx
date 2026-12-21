import { redirect } from 'next/navigation'

// The admin panel is a single screen. Old nested admin URLs go to /admin.
export default function AdminCatchAllPage() {
  redirect('/admin')
}
