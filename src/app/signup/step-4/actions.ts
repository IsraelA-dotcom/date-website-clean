'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function uploadPhoto(formData: FormData) {
  const supabase = createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    console.error('User not found.')
    return redirect('/login')
  }

  const photo = formData.get('photo') as File

  if (!photo || photo.size === 0) {
    console.error('No photo provided.')
    // You might want to handle this error more gracefully
    return redirect('/signup/step-4?error=No photo selected')
  }

  const filePath = `${user.id}/${Date.now()}_${photo.name}`

  const { error: uploadError } = await supabase.storage
    .from('photos')
    .upload(filePath, photo)

  if (uploadError) {
    console.error('Storage Upload Error:', uploadError)
    return redirect('/error')
  }

  const { data: { publicUrl } } = supabase.storage
    .from('photos')
    .getPublicUrl(filePath)

  const { error: dbError } = await supabase.from('photos').insert({
    user_id: user.id,
    image_url: publicUrl,
  })

  if (dbError) {
    console.error('Database Insert Error:', dbError)
    return redirect('/error')
  }

  // Also update the avatar_url in the profiles table
  const { error: profileError } = await supabase.from('profiles').update({
    avatar_url: publicUrl,
    updated_at: new Date(),
  }).eq('id', user.id)

  if (profileError) {
    console.error('Profile Update Error:', profileError)
    return redirect('/error')
  }

  // Redirect to the final step
  return redirect('/signup/step-5')
}
