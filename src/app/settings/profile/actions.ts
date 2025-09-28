'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

// Define the state type
type FormState = {
  error?: string | null
  success?: string | null
}

export async function updateProfile(prevState: FormState, formData: FormData): Promise<FormState> {
  const supabase = createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    // This should not happen if the page is protected, but as a safeguard:
    redirect('/login')
  }

  const fullName = formData.get('fullName') as string
  const username = formData.get('username') as string
  const website = formData.get('website') as string
  const bio = formData.get('bio') as string

  // Basic validation
  if (!fullName || !username) {
    return { error: 'Full Name and Username are required.' }
  }

  const { error } = await supabase.from('profiles').update({
    full_name: fullName,
    username,
    website,
    bio,
    updated_at: new Date(),
  }).eq('id', user.id)

  if (error) {
    console.error('Error updating profile:', error)
    return { error: 'Could not update profile. Please try again.' }
  }

  revalidatePath('/dashboard')
  revalidatePath('/settings/profile')
  return { success: 'Profile updated successfully.' }
}
