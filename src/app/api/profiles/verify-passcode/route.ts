import { NextResponse } from 'next/server';
import { createServiceClient } from '@/infrastructure/supabase/server';
import { SupabaseProfileRepository } from '@/infrastructure/repositories/supabase-profile-repository';

export async function POST(request: Request) {
  const { profileId, passcode } = await request.json();
  if (!profileId || !passcode) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  const supabase = await createServiceClient();
  const profiles = new SupabaseProfileRepository(supabase);
  const valid = await profiles.verifyPasscode(profileId, passcode);

  if (!valid) {
    return NextResponse.json({ error: 'Incorrect passcode' }, { status: 401 });
  }

  return NextResponse.json({ ok: true });
}
