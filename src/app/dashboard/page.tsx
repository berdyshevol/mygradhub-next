import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { createClient } from '@/infrastructure/supabase/server';
import { SupabaseProfileRepository } from '@/infrastructure/repositories/supabase-profile-repository';
import { SupabasePhotoRepository } from '@/infrastructure/repositories/supabase-photo-repository';
import { Wordmark } from '@/components/ui/wordmark';
import { Confetti } from '@/components/ui/confetti';
import { TabBar } from '@/components/ui/tabbar';
import { SettingsMenu } from '@/components/features/settings-menu';
import { CopyLinkButton } from '@/components/features/copy-link-button';
import { IconEdit, IconPlus, IconSearch, IconBookmark, IconShare } from '@/components/ui/icons';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const profiles = new SupabaseProfileRepository(supabase);
  const photos = new SupabasePhotoRepository(supabase);
  const profile = await profiles.findByUserId(user.id);

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://mygradhub.com';
  const shareUrl = profile ? `${appUrl}/grad/${profile.slug}` : null;

  let photoList: Awaited<ReturnType<typeof photos.listByProfile>> = [];
  let photoCount = 0;
  if (profile) {
    photoList = await photos.listByProfile(profile.id);
    photoCount = photoList.length;
  }

  return (
    <main className="mg-page mg-scroll">
      {/* Top bar */}
      <div style={{ padding: '16px 20px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Wordmark />
        <SettingsMenu />
      </div>

      {!profile ? (
        /* ── Welcome / empty state ── */
        <div style={{ padding: '40px 20px' }}>
          <div style={{ position: 'relative' }}>
            <Confetti seed={7} count={14} />
            <div style={{ position: 'relative', textAlign: 'center', padding: '32px 0' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🎓</div>
              <p className="mg-eyebrow" style={{ marginBottom: 10 }}>Welcome!</p>
              <h1 className="mg-display" style={{ fontSize: 32, margin: '0 0 12px' }}>
                Create your<br /><em>graduation page.</em>
              </h1>
              <p style={{ fontSize: 15, color: 'var(--ink-soft)', lineHeight: 1.5, maxWidth: 280, margin: '0 auto 24px' }}>
                Add your graduate&apos;s name, school, photos, and get a shareable link in minutes.
              </p>
              <Link href="/dashboard/edit?new=1" className="mg-btn mg-btn--primary">
                <IconPlus size={14} /> Create your page
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* ── Hero card ── */}
          <div style={{ padding: '8px 18px 0' }}>
            <div style={{ borderRadius: 22, padding: 18, background: 'var(--ink)', color: 'var(--paper)', position: 'relative', overflow: 'hidden' }}>
              <Confetti seed={2} count={10} />
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', position: 'relative' }}>
                <div className="mg-photo mg-photo--terra" style={{ width: 96, height: 120, borderRadius: 14, flexShrink: 0 }}>
                  {photoList[0] && (
                    <Image src={photoList[0].publicUrl} alt={profile.graduateName} fill style={{ objectFit: 'cover', borderRadius: 14 }} />
                  )}
                </div>
                <div style={{ flex: 1, paddingBottom: 4 }}>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--terracotta-soft)', letterSpacing: '0.1em' }}>
                    CLASS OF {profile.graduationYear}
                  </div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.05, margin: '6px 0 6px' }}>
                    {profile.graduateName}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'rgba(247,241,232,0.65)', lineHeight: 1.4 }}>
                    {profile.school} · {profile.city}
                  </div>
                </div>
              </div>

              {shareUrl && (
                <div style={{ marginTop: 18, background: 'rgba(247,241,232,0.10)', border: '1px solid rgba(247,241,232,0.18)', borderRadius: 12, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, position: 'relative' }}>
                  <IconShare size={15} />
                  <div style={{ flex: 1, fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--paper)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {shareUrl.replace('https://', '')}
                  </div>
                  <CopyLinkButton url={shareUrl} />
                </div>
              )}
            </div>
          </div>

          <div style={{ padding: '14px 18px 0', display: 'flex', gap: 10 }}>
            <Link href="/dashboard/edit" className="mg-btn mg-btn--ghost" style={{ flex: 1, height: 44 }}>
              <IconEdit size={14} /> Edit
            </Link>
            <Link href="/dashboard/photos" className="mg-btn mg-btn--primary" style={{ flex: 1, height: 44 }}>
              <IconPlus size={14} /> Add photos
            </Link>
          </div>

          {/* ── Gallery preview ── */}
          <div style={{ padding: '28px 20px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
              <div>
                <hr className="mg-ribbon mg-ribbon--short" />
                <p className="mg-eyebrow" style={{ marginTop: 10 }}>
                  Your gallery{photoCount > 0 ? ` · ${photoCount} photos` : ''}
                </p>
              </div>
              {photoCount > 0 && (
                <Link href="/dashboard/photos" style={{ fontSize: 12, color: 'var(--terracotta)' }}>Manage</Link>
              )}
            </div>

            {photoCount === 0 ? (
              <Link href="/dashboard/photos" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 120, borderRadius: 14, border: '1.5px dashed var(--line-strong)', color: 'var(--ink-mute)', fontSize: 14 }}>
                <span style={{ marginRight: 8, display: 'flex' }}><IconPlus size={18} /></span> Add your first photos
              </Link>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
                {photoList.slice(0, 7).map(p => (
                  <div key={p.id} style={{ aspectRatio: '1', borderRadius: 8, overflow: 'hidden', position: 'relative' }}>
                    <Image src={p.publicUrl} alt="" fill style={{ objectFit: 'cover' }} />
                  </div>
                ))}
                <Link href="/dashboard/photos" style={{ aspectRatio: '1', borderRadius: 8, border: '1.5px dashed var(--line-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-mute)' }}>
                  <IconPlus size={22} />
                </Link>
              </div>
            )}
          </div>

          {/* ── Quick links ── */}
          <div style={{ padding: '32px 20px 0' }}>
            <hr className="mg-ribbon mg-ribbon--short" />
            <p className="mg-eyebrow" style={{ marginTop: 10, marginBottom: 12 }}>Quick links</p>
            <div className="mg-card" style={{ padding: 4, borderRadius: 18 }}>
              {[
                { icon: <IconSearch size={14} />, l: 'Browse vendors', d: 'Find photographers, florists, venues', href: '/vendors' },
                { icon: <IconBookmark size={14} />, l: 'Your saved vendors', d: 'Your shortlist', href: '/bookmarks' },
                ...(shareUrl ? [{ icon: <IconShare size={14} />, l: 'Share your page', d: 'Send the link to extended family', href: shareUrl }] : []),
              ].map((r, i, arr) => (
                <Link
                  key={i}
                  href={r.href}
                  style={{ padding: '14px 14px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: i < arr.length - 1 ? '1px solid var(--line)' : 'none', textDecoration: 'none', color: 'inherit' }}
                >
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--champagne-soft)', color: 'var(--terracotta)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {r.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{r.l}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 2 }}>{r.d}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </>
      )}

      <TabBar />
    </main>
  );
}
