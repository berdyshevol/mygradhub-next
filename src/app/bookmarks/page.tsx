import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/infrastructure/supabase/server';
import { SupabaseBookmarkRepository } from '@/infrastructure/repositories/supabase-bookmark-repository';
import { TabBar } from '@/components/ui/tabbar';
import { Wordmark } from '@/components/ui/wordmark';
import { BookmarksClient } from '@/components/features/bookmarks-client';
import { IconArrow } from '@/components/ui/icons';

export default async function BookmarksPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?next=/bookmarks');

  const repo = new SupabaseBookmarkRepository(supabase);
  const bookmarks = await repo.listByUser(user.id);

  return (
    <main className="mg-page mg-scroll">
      <div style={{ padding: '16px 20px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Wordmark />
      </div>

      <div style={{ padding: '8px 20px 0' }}>
        <hr className="mg-ribbon mg-ribbon--short" />
        <h1 className="mg-display" style={{ fontSize: 30, margin: '10px 0 4px' }}>
          Saved <em>vendors.</em>
        </h1>
        <p style={{ fontSize: 13, color: 'var(--ink-mute)', margin: '0 0 16px' }}>
          {bookmarks.length} saved {bookmarks.length === 1 ? 'vendor' : 'vendors'}
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <div style={{ padding: '48px 20px', textAlign: 'center' }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🔖</div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 22, marginBottom: 8 }}>You haven&apos;t saved any vendors yet</div>
          <p style={{ fontSize: 14, color: 'var(--ink-mute)', margin: '0 0 24px', lineHeight: 1.5 }}>
            When you save a vendor from the directory, they&apos;ll appear here.
          </p>
          <Link href="/vendors" className="mg-btn mg-btn--primary">
            Browse vendors <IconArrow size={14} />
          </Link>
        </div>
      ) : (
        <BookmarksClient initialBookmarks={bookmarks} />
      )}

      <TabBar />
    </main>
  );
}
