import { redirect } from 'next/navigation';
import { createClient } from '@/infrastructure/supabase/server';
import { SupabaseProfileRepository } from '@/infrastructure/repositories/supabase-profile-repository';
import { EditProfileForm } from '@/components/features/edit-profile-form';
import { IconBack } from '@/components/ui/icons';
import Link from 'next/link';
import { Wordmark } from '@/components/ui/wordmark';

export default async function EditProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ new?: string }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const profiles = new SupabaseProfileRepository(supabase);
  const profile = await profiles.findByUserId(user.id);
  const params = await searchParams;

  if (!profile && !params.new) {
    redirect('/dashboard/edit?new=1');
  }

  if (profile && params.new) {
    redirect('/dashboard/edit');
  }

  return (
    <main className="mg-page" style={{ overflowY: 'auto', paddingBottom: 40 }}>
      <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/dashboard" className="mg-iconbtn" aria-label="Back"><IconBack /></Link>
        <Wordmark size={17} />
        <div style={{ width: 40 }} />
      </div>

      <div style={{ padding: '24px 22px 0' }}>
        <p className="mg-eyebrow">{profile ? 'Edit profile' : 'Create profile'}</p>
        <h1 className="mg-display" style={{ fontSize: 32, margin: '8px 0 24px' }}>
          {profile ? 'Update your\ngrad\'s' : 'Tell us about\nyour'} <em>page.</em>
        </h1>
        <EditProfileForm profile={profile} />
      </div>
    </main>
  );
}
