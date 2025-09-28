import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { signOut } from '@/app/login/actions';

export default async function AuthButton() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user ? (
    <div className='flex items-center gap-4'>
      Hey, {user.email}!
      <form action={signOut}>
        <button className='py-2 px-4 rounded-md border border-brand-purple-dark bg-white text-brand-purple-dark font-semibold shadow hover:bg-brand-purple-dark hover:text-white focus:outline-none focus:ring-2 focus:ring-pink-300 transition'>
          Logout
        </button>
      </form>
    </div>
  ) : (
    <Link
      href='/login'
      className='text-white font-bold hover:text-pink-300 transition-colors px-3 py-2'
    >
      Login
    </Link>
  );
}
