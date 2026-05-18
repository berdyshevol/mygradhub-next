import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { createClient } from '@/infrastructure/supabase/server';
import { createServiceClient } from '@/infrastructure/supabase/server';
import { SupabaseProfileRepository } from '@/infrastructure/repositories/supabase-profile-repository';
import { SupabasePhotoRepository } from '@/infrastructure/repositories/supabase-photo-repository';
import { Confetti } from '@/components/ui/confetti';
import { CopyLinkButton } from '@/components/features/copy-link-button';
import { PasscodeGate } from '@/components/features/passcode-gate';
import { IconShare } from '@/components/ui/icons';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createServiceClient();
  const profiles = new SupabaseProfileRepository(supabase);
  const profile = await profiles.findBySlug(slug);
  if (!profile) return { title: 'Page not found' };
  return {
    title: `${profile.graduateName} — Class of ${profile.graduationYear} | MyGradHub`,
    description: profile.personalNote,
  };
}

export default async function GradPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const supabase = await createClient();
  const service = await createServiceClient();
  const { data: { user } } = await supabase.auth.getUser();

  const profiles = new SupabaseProfileRepository(service);
  const photos = new SupabasePhotoRepository(service);
  const profile = await profiles.findBySlug(slug);

  if (!profile) notFound();

  const isOwner = user?.id === profile.userId;
  const isPrivate = profile.visibility === 'private' && !isOwner;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://mygradhub.com';
  const shareUrl = `${appUrl}/grad/${slug}`;

  const photoList = await photos.listByProfile(profile.id);

  return (
    <>
      {isPrivate && (
        <PasscodeGate profileId={profile.id} graduateName={profile.graduateName} />
      )}

      <main className="mg-page" style={{ overflowY: 'auto', paddingBottom: 60 }} data-private={isPrivate}>
        {/* URL bar */}
        <div style={{ padding: '16px 18px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--ink-mute)', letterSpacing: '0.06em' }}>
            mygradhub.com/<span style={{ color: 'var(--terracotta)' }}>{slug}</span>
          </div>
          <CopyLinkButton url={shareUrl} label={<IconShare size={15} />} />
        </div>

        {/* Hero */}
        <div style={{ position: 'relative', padding: '36px 24px 8px', textAlign: 'center' }}>
          <Confetti seed={5} count={18} />
          <div style={{ position: 'relative' }}>
            <p className="mg-eyebrow" style={{ color: 'var(--terracotta)' }}>Class of {profile.graduationYear}</p>
            <h1 className="mg-display" style={{ fontSize: 44, lineHeight: 1.0, margin: '12px 0 6px' }}>
              {profile.graduateName.split(' ')[0]} is<br />
              <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>graduating.</em>
            </h1>
            <hr className="mg-ribbon mg-ribbon--med" style={{ margin: '14px auto 0' }} />
          </div>
        </div>

        {/* First photo hero */}
        {photoList.length > 0 && (
          <div style={{ padding: '20px 22px 0' }}>
            <div style={{ height: 360, borderRadius: 18, overflow: 'hidden', position: 'relative' }}>
              <Image src={photoList[0].publicUrl} alt={profile.graduateName} fill style={{ objectFit: 'cover' }} priority />
            </div>
          </div>
        )}

        {/* Facts grid */}
        <div style={{ padding: '24px 26px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 20px' }}>
            <div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, letterSpacing: '0.12em', color: 'var(--ink-mute)' }}>SCHOOL</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 19, marginTop: 4 }}>{profile.school}</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, letterSpacing: '0.12em', color: 'var(--ink-mute)' }}>YEAR</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 19, marginTop: 4 }}>{profile.graduationYear}</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, letterSpacing: '0.12em', color: 'var(--ink-mute)' }}>CITY</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 19, marginTop: 4 }}>{profile.city}</div>
            </div>
            {profile.whatsNext && (
              <div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, letterSpacing: '0.12em', color: 'var(--ink-mute)' }}>NEXT</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 19, marginTop: 4 }}>{profile.whatsNext}</div>
              </div>
            )}
          </div>
        </div>

        {/* Personal note */}
        {profile.personalNote && (
          <div style={{ padding: '32px 26px 0' }}>
            <hr className="mg-ribbon mg-ribbon--short" />
            <p style={{ fontFamily: 'var(--serif)', fontSize: 18, lineHeight: 1.45, margin: '14px 0 0', color: 'var(--ink-soft)', fontStyle: 'italic' }}>
              {profile.personalNote}
            </p>
          </div>
        )}

        {/* Photo gallery */}
        {photoList.length > 0 && (
          <div style={{ padding: '36px 22px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
              <div>
                <hr className="mg-ribbon mg-ribbon--short" />
                <p className="mg-eyebrow" style={{ marginTop: 10 }}>Memories</p>
              </div>
              <span style={{ fontSize: 12, color: 'var(--ink-mute)' }}>{photoList.length} photos</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
              {photoList.map((photo, i) => (
                <div key={photo.id} style={{ aspectRatio: '0.75', borderRadius: 8, overflow: 'hidden', position: 'relative' }}>
                  <Image
                    src={photo.publicUrl}
                    alt=""
                    fill
                    style={{ objectFit: 'cover' }}
                    loading={i < 4 ? 'eager' : 'lazy'}
                    sizes="(max-width: 430px) 50vw, 200px"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{ padding: '40px 22px 60px', textAlign: 'center' }}>
          <hr className="mg-ribbon mg-ribbon--short" style={{ margin: '0 auto 14px' }} />
          <div style={{ fontFamily: 'var(--serif)', fontSize: 18, fontStyle: 'italic', color: 'var(--ink-soft)' }}>
            With love, from the {profile.graduateName.split(' ').slice(-1)[0]} family
          </div>
          <div style={{ marginTop: 22, fontSize: 11, color: 'var(--ink-mute)', fontFamily: 'var(--mono)', letterSpacing: '0.1em' }}>
            MADE WITH <span style={{ color: 'var(--terracotta)' }}>MYGRADHUB</span> ·{' '}
            <Link href="/signup" style={{ color: 'var(--ink-mute)', textDecoration: 'underline' }}>MAKE YOUR OWN</Link>
          </div>
        </div>
      </main>
    </>
  );
}
