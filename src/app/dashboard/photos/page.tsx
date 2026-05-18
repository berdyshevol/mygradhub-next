import { redirect } from 'next/navigation';
import { createClient } from '@/infrastructure/supabase/server';
import { SupabaseProfileRepository } from '@/infrastructure/repositories/supabase-profile-repository';
import { SupabasePhotoRepository } from '@/infrastructure/repositories/supabase-photo-repository';
import Link from 'next/link';
import { Wordmark } from '@/components/ui/wordmark';
import { IconBack } from '@/components/ui/icons';
import { PhotoUploadClient } from '@/components/features/photo-upload-client';

export default async function PhotoUploadPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const profiles = new SupabaseProfileRepository(supabase);
  const photos = new SupabasePhotoRepository(supabase);
  const profile = await profiles.findByUserId(user.id);

  if (!profile) redirect('/dashboard/edit?new=1');

  const photoList = await photos.listByProfile(profile.id);

  return (
    <main className="mg-page" style={{ overflowY: 'auto', paddingBottom: 40 }}>
      <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/dashboard" className="mg-iconbtn" aria-label="Back"><IconBack /></Link>
        <Wordmark size={17} />
        <div style={{ width: 40 }} />
      </div>

      <div style={{ padding: '24px 22px 0' }}>
        <hr className="mg-ribbon mg-ribbon--short" />
        <p className="mg-eyebrow" style={{ marginTop: 10 }}>Your gallery · {photoList.length} photos</p>
        <h1 className="mg-display" style={{ fontSize: 30, margin: '8px 0 24px' }}>
          Manage your<br /><em>photos.</em>
        </h1>
        <PhotoUploadClient
          profileId={profile.id}
          initialPhotos={photoList}
        />
      </div>
    </main>
  );
}
