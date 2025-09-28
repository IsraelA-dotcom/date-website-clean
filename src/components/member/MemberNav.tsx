'use client';

import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function MemberNav() {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  return (
    <nav className="bg-gray-900 text-white px-4 py-3 flex gap-6 items-center shadow-md">
      <Link href="/dashboard" className="hover:text-purple-400">
        Dashboard
      </Link>
      <Link href="/settings/profile" className="hover:text-purple-400">
        Profile
      </Link>
      <button
        onClick={handleLogout}
        className="ml-auto rounded bg-purple-600 px-4 py-1 hover:bg-purple-700"
      >
        Logout
      </button>
    </nav>
  );
}
