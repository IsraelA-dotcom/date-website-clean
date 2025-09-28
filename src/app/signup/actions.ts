'use server';

import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { SupabaseClient } from '@supabase/supabase-js';
import { v4 as uuidv4 } from 'uuid';

interface ProfileData {
  gender: string;
  interested_in: string;
  date_of_birth: string;
  location: string;
  smoking_habits: string;
  drinking_habits: string;
  occupation: string;
  partner_min_age: number;
  partner_max_age: number;
  relationship_goal: string;
  verification_status: string;
}

const PROFILE_PHOTOS_BUCKET = 'profile-photos';
const MAX_UPLOAD_ATTEMPTS = 2;

function extractProfileData(formData: FormData): ProfileData {
  // Format date properly for PostgreSQL
  const year = formData.get('birthYear') as string;
  const month = formData.get('birthMonth') as string;
  const day = formData.get('birthDay') as string;

  // Ensure month and day are two digits
  const formattedMonth = month.padStart(2, '0');
  const formattedDay = day.padStart(2, '0');

  return {
    gender: (formData.get('gender') as string) || '',
    interested_in: (formData.get('interestedIn') as string) || '',
    date_of_birth: `${year}-${formattedMonth}-${formattedDay}`,
    location: (formData.get('location') as string) || '',
    smoking_habits: (formData.get('smoking') as string) || '',
    drinking_habits: (formData.get('drinking') as string) || '',
    occupation: (formData.get('occupation') as string) || '',
    partner_min_age:
      parseInt(formData.get('partnerMinAge') as string, 10) || 18,
    partner_max_age:
      parseInt(formData.get('partnerMaxAge') as string, 10) || 99,
    relationship_goal: (formData.get('relationshipGoal') as string) || '',
    verification_status: 'pending',
  };
}

async function uploadPhotos(
  supabase: SupabaseClient,
  userId: string,
  photos: File[],
) {
  const photoUrls: string[] = [];
  const uploadedFileNames: string[] = [];

  for (const photo of photos) {
    const fileName = `${userId}/${uuidv4()}`;
    let uploadError;

    for (let attempt = 0; attempt < MAX_UPLOAD_ATTEMPTS; attempt++) {
      const { error } = await supabase.storage
        .from(PROFILE_PHOTOS_BUCKET)
        .upload(fileName, photo);

      uploadError = error;
      if (!error) break;

      if (attempt === 0 && error.message.includes('bucket not found')) {
        const admin = createAdminClient();
        await admin.storage.createBucket(PROFILE_PHOTOS_BUCKET, {
          public: true,
        });
        continue;
      }
    }

    if (uploadError) {
      throw new Error(`Failed to upload photos: ${uploadError.message}`);
    }

    const { data: urlData } = supabase.storage
      .from(PROFILE_PHOTOS_BUCKET)
      .getPublicUrl(fileName);

    photoUrls.push(urlData.publicUrl);
    uploadedFileNames.push(fileName);
  }

  return { photoUrls, uploadedFileNames };
}

async function createUserProfile(
  adminClient: SupabaseClient,
  userId: string,
  profileData: ProfileData,
  photoUrls: string[],
  profileIntro: string,
) {
  // Upsert the complete profile data
  const { error: profileError } = await adminClient.from('profiles').upsert(
    {
      id: userId,
      gender: profileData.gender,
      interested_in: profileData.interested_in,
      date_of_birth: profileData.date_of_birth,
      location: profileData.location,
      smoking_habits: profileData.smoking_habits,
      drinking_habits: profileData.drinking_habits,
      occupation: profileData.occupation,
      partner_min_age: profileData.partner_min_age,
      partner_max_age: profileData.partner_max_age,
      relationship_goal: profileData.relationship_goal,
      verification_status: profileData.verification_status,
      bio: profileIntro,
      onboarding_step: 2, // Mark as completed basic signup
    },
    { onConflict: 'id' },
  );

  if (profileError) {
    throw new Error(`Failed to save user profile: ${profileError.message}`);
  }

  // Then insert photos separately
  for (let i = 0; i < photoUrls.length; i++) {
    const { error: photoError } = await adminClient.from('photos').insert({
      user_id: userId,
      url: photoUrls[i],
      is_primary: i === 0, // First photo is primary
    });

    if (photoError) {
      throw new Error(`Failed to save photo: ${photoError.message}`);
    }
  }
}

export async function completeMultiStepSignup(formData: FormData) {
  const supabase = await createClient();
  const adminClient = createAdminClient();
  let userId: string | null = null;
  let uploadedFileNames: string[] = [];

  try {
    // 1. Extract form data
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const photos = formData.getAll('photos') as File[];
    const profileData = extractProfileData(formData);

    // Log the user metadata before sending to Supabase
    console.log(
      'Attempting to create user with metadata:',
      JSON.stringify(
        {
          gender: profileData.gender,
          interested_in: profileData.interested_in,
          date_of_birth: profileData.date_of_birth,
          location: profileData.location,
          smoking_habits: profileData.smoking_habits,
          drinking_habits: profileData.drinking_habits,
          occupation: profileData.occupation,
          partner_min_age: profileData.partner_min_age,
          partner_max_age: profileData.partner_max_age,
          relationship_goal: profileData.relationship_goal,
          verification_status: profileData.verification_status,
          full_name: 'New User',
          verification_photo_url:
            (formData.get('verification_photo_url') as string) || '',
          onboarding_completed: true,
        },
        null,
        2,
      ),
    );

    // 2. Create user in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          gender: profileData.gender,
          interested_in: profileData.interested_in,
          date_of_birth: profileData.date_of_birth,
          location: profileData.location,
          smoking_habits: profileData.smoking_habits,
          drinking_habits: profileData.drinking_habits,
          occupation: profileData.occupation,
          partner_min_age: profileData.partner_min_age,
          partner_max_age: profileData.partner_max_age,
          relationship_goal: profileData.relationship_goal,
          verification_status: profileData.verification_status,
          full_name: 'New User',
          verification_photo_url:
            (formData.get('verification_photo_url') as string) || '',
          onboarding_completed: true,
        },
      },
    });

    if (authError || !authData?.user) {
      const message =
        authError?.code === 'user_already_exists' ||
        (authError?.status === 400 &&
          /already registered/i.test(authError.message))
          ? 'Email already registered. Try logging in or use another email.'
          : authError?.message || 'Could not create user.';

      console.error('Supabase Auth Error:', authError);
      return { success: false, error: message };
    }

    userId = authData.user.id;

    // 3. Upload photos
    const { photoUrls, uploadedFileNames: fileNames } = await uploadPhotos(
      supabase,
      userId,
      photos,
    );
    uploadedFileNames = fileNames;

    // 4. Create user profile
    await createUserProfile(
      adminClient,
      userId,
      profileData,
      photoUrls,
      formData.get('profileIntro') as string,
    );

    return { success: true, error: null };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Sign-up process failed:', message);

    // Cleanup on failure
    if (userId) {
      const supabaseAdmin = createAdminClient();
      if (uploadedFileNames.length > 0) {
        await supabaseAdmin.storage
          .from(PROFILE_PHOTOS_BUCKET)
          .remove(uploadedFileNames);
      }
      await supabaseAdmin.auth.admin.deleteUser(userId);
    }

    return {
      success: false,
      error: message || 'An unexpected error occurred during sign-up.',
    };
  }
}
