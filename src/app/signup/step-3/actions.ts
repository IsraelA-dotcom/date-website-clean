'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function updateGoalsAndLifestyle(formData: FormData) {
  const supabase = createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    console.error('User not found.')
    return redirect('/login')
  }

  const goals = formData.getAll('goals') as string[]
  const lifestyleTags = formData.getAll('lifestyle_tags') as string[]

  const { error } = await supabase.from('profiles').update({
    goals: goals,
    lifestyle_tags: lifestyleTags,
    updated_at: new Date(),
  }).eq('id', user.id)

  if (error) {
    console.error('Update Goals Error:', error)
    return redirect('/error')
  }

  // Redirect to the photo upload step
  return redirect('/signup/step-4')
}
