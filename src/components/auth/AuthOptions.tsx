'use client'

import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import Icons from '@/components/icons'; 
import { useRouter } from 'next/navigation';

export function AuthOptions() {
  const router = useRouter();
  const supabase = createClient();

  const handleOAuthLogin = async (provider: 'google' | 'apple') => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });

    if (error) {
      console.error('OAuth error:', error);
      // Show error to user
    }
  };

  return (
    <div className="grid gap-4">
      <Button 
        variant="outline" 
        onClick={() => handleOAuthLogin('google')}
        className="w-full"
      >
        <Icons.google className="mr-2 h-4 w-4" />
        Continue with Google
      </Button>
      
      <Button 
        variant="outline" 
        onClick={() => handleOAuthLogin('apple')}
        className="w-full"
      >
        <Icons.apple className="mr-2 h-4 w-4" />
        Continue with Apple
      </Button>
      
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>
      
      <Button 
        onClick={() => router.push('/signup')}
        className="w-full"
      >
        Sign up with Email
      </Button>
    </div>
  );
}
