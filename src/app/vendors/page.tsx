import { createServiceClient } from '@/infrastructure/supabase/server';
import { createClient } from '@/infrastructure/supabase/server';
import { SupabaseVendorRepository } from '@/infrastructure/repositories/supabase-vendor-repository';
import { SupabaseBookmarkRepository } from '@/infrastructure/repositories/supabase-bookmark-repository';
import { VendorDirectoryClient } from '@/components/features/vendor-directory-client';
import { TabBar } from '@/components/ui/tabbar';
import { IconFilter } from '@/components/ui/icons';

export const revalidate = 60;

export default async function VendorsPage() {
  const service = await createServiceClient();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const vendorRepo = new SupabaseVendorRepository(service);
  const [vendors, cities] = await Promise.all([
    vendorRepo.list(undefined, true),
    vendorRepo.listCities(),
  ]);

  let savedIds: string[] = [];
  if (user) {
    const bookmarks = new SupabaseBookmarkRepository(supabase);
    savedIds = await bookmarks.getSavedVendorIds(user.id);
  }

  return (
    <main className="mg-page mg-scroll">
      {/* Header */}
      <div style={{ padding: '16px 20px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <p className="mg-eyebrow">Vendor directory</p>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 26, lineHeight: 1.05, marginTop: 4 }}>
            For the <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>celebration</em>.
          </div>
        </div>
        <button className="mg-iconbtn" aria-label="Filter"><IconFilter /></button>
      </div>

      <VendorDirectoryClient
        vendors={vendors}
        cities={cities}
        isLoggedIn={!!user}
        initialSavedIds={savedIds}
      />

      <TabBar />
    </main>
  );
}
