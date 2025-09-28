import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get('file') as File | null;
  const userId = (formData.get('userId') as string) || '';

  if (!file || !userId) {
    return NextResponse.json(
      { error: 'Missing file or userId' },
      { status: 400 },
    );
  }

  const supabase = createAdminClient();

  // Ensure bucket exists and is public
  const bucket = 'verifications';
  const { error: bucketErr } = await supabase.storage.createBucket(bucket, {
    public: true,
  });
  // Ignore error if bucket already exists

  const fileName = `${userId}/${Date.now()}.jpg`;
  const { error: uploadErr } = await supabase.storage
    .from(bucket)
    .upload(fileName, file, {
      upsert: true,
      contentType: file.type || 'image/jpeg',
    });

  if (uploadErr) {
    return NextResponse.json({ error: uploadErr.message }, { status: 500 });
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(bucket).getPublicUrl(fileName);

  return NextResponse.json({ url: publicUrl });
}
