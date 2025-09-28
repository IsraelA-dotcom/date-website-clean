'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function updateProfile(formData: FormData) {
  const supabase = createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    console.error('User not found.')
    return redirect('/login')
  }

  const fullName = formData.get('full_name') as string
  const username = formData.get('username') as string
  const bio = formData.get('bio') as string

  const { error } = await supabase.from('profiles').update({
    full_name: fullName,
    username: username,
    bio: bio,
    updated_at: new Date(),
  }).eq('id', user.id)

  if (error) {
    console.error('Update Profile Error:', error)
    return redirect('/error')
  }

  // Redirect to the next step in the signup process
  return redirect('/signup/step-3')
}
