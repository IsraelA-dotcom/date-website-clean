import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/';

  if (code) {
    const supabase = createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Check if user has completed profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('profile_complete')
        .eq('user_id', data.user?.id)
        .single();

      const redirectPath = profile?.profile_complete ? '/dashboard' : '/signup';
      return NextResponse.redirect(`${origin}${redirectPath}`);
    }
  }

  return NextResponse.redirect(
    `${origin}/login?error=Could not process authentication`,
  );
}
