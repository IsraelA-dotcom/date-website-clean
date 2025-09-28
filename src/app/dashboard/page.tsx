export const dynamic = 'force-dynamic';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import MemberNav from '@/components/member/MemberNav';

export default async function Dashboard() {
  // During static export the Supabase client may not be fully configured.
  // If anything throws we show a placeholder so the page can prerender.
  try {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect('/login');
  }

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('username, full_name, avatar_url, website')
    .eq('id', user.id)
    .single();

  if (error || !profile) {
    // This could happen if the profile wasn't created correctly during sign-up.
    // Or if there's a delay. For now, we'll just show a generic message.
    // A better approach might be to guide the user to complete their profile.
    return <div>Could not load profile. Please try again later.</div>;
  }

  } catch (err) {
    console.error('Dashboard prerender error:', err);
    // Show a minimal placeholder during build/export to prevent failure.
    return <div>Dashboard will be available after deployment.</div>;
  }

  return (
    <>
      <MemberNav />
    <div className='w-full max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8'>
      <div className='bg-white shadow-lg rounded-lg overflow-hidden'>
        <div className='p-8'>
          <div className='flex flex-col md:flex-row items-center md:items-start gap-8'>
            <img
              src={
                profile.avatar_url ||
                `https://api.dicebear.com/8.x/initials/svg?seed=${profile.username}`
              }
              alt={`${profile.username}'s avatar`}
              className='w-32 h-32 rounded-full object-cover border-4 border-indigo-500'
            />
            <div className='flex-grow text-center md:text-left'>
              <h1 className='text-4xl font-bold text-gray-900'>
                {profile.full_name}
              </h1>
              <p className='text-xl text-gray-500 mt-1'>@{profile.username}</p>
              {profile.website && (
                <a
                  href={profile.website}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-indigo-600 hover:underline mt-2 inline-block'
                >
                  {profile.website}
                </a>
              )}
              <div className='mt-6'>
                <Link href='/settings/profile'>
                  <button className='px-6 py-2 font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700'>
                    Edit Profile
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='mt-12'>
        <h2 className='text-2xl font-bold text-gray-800'>Your Hub</h2>
        <p className='text-gray-600'>Quick links to manage your experience.</p>
        <div className='mt-6 grid grid-cols-1 md:grid-cols-3 gap-6'>
          {/* Placeholder cards for other dashboard features */}
          <div className='bg-white p-6 rounded-lg shadow'>
            <h3 className='font-semibold text-lg'>Browse Matches</h3>
            <p className='text-gray-600 mt-2'>
              Start discovering other members.
            </p>
          </div>
          <div className='bg-white p-6 rounded-lg shadow'>
            <h3 className='font-semibold text-lg'>Messages</h3>
            <p className='text-gray-600 mt-2'>View your conversations.</p>
          </div>
          <div className='bg-white p-6 rounded-lg shadow'>
            <h3 className='font-semibold text-lg'>Subscription</h3>
            <p className='text-gray-600 mt-2'>Manage your plan.</p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
