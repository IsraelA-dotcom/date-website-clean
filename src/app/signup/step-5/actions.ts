'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function acceptTerms() {
  const supabase = createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return redirect('/login')
  }

  const { error } = await supabase
    .from('profiles')
    .update({ terms_accepted: true })
    .eq('id', user.id)

  if (error) {
    console.error('Error updating profile with terms acceptance:', error)
    return redirect('/signup/step-5?message=Could not complete sign-up. Please try again.')
  }

  return redirect('/dashboard')
}
