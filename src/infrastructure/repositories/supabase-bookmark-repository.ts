import type { SupabaseClient } from '@supabase/supabase-js';
import type { Bookmark, BookmarkedVendor, BookmarkRepository } from '@/domain/bookmark';

type Row = {
  id: string;
  user_id: string;
  vendor_id: string;
  note: string | null;
  created_at: string;
  vendors: {
    id: string;
    name: string;
    category: string;
    city: string;
    specialty_tags: string[];
    visible: boolean;
    vendor_photos: { public_url: string; display_order: number }[];
  } | null;
};

function toBookmark(row: Row): Bookmark {
  return {
    id: row.id,
    userId: row.user_id,
    vendorId: row.vendor_id,
    note: row.note ?? undefined,
    createdAt: new Date(row.created_at),
  };
}

function toBookmarkedVendor(row: Row): BookmarkedVendor {
  const vendor = row.vendors;
  const sortedPhotos = (vendor?.vendor_photos ?? []).sort(
    (a, b) => a.display_order - b.display_order
  );
  return {
    ...toBookmark(row),
    vendor: {
      id: row.vendor_id,
      name: vendor?.name ?? 'Vendor no longer available',
      category: vendor?.category ?? '',
      city: vendor?.city ?? '',
      specialtyTags: vendor?.specialty_tags ?? [],
      coverPhotoUrl: sortedPhotos[0]?.public_url,
      visible: vendor?.visible ?? false,
    },
  };
}

export class SupabaseBookmarkRepository implements BookmarkRepository {
  constructor(private readonly supabase: SupabaseClient) {}

  async listByUser(userId: string) {
    const { data, error } = await this.supabase
      .from('bookmarks')
      .select('*, vendors(id, name, category, city, specialty_tags, visible, vendor_photos(public_url, display_order))')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data as Row[]).map(toBookmarkedVendor);
  }

  async findByUserAndVendor(userId: string, vendorId: string) {
    const { data } = await this.supabase
      .from('bookmarks')
      .select('*')
      .eq('user_id', userId)
      .eq('vendor_id', vendorId)
      .single();
    return data ? toBookmark(data as Row) : null;
  }

  async save(userId: string, vendorId: string) {
    const { data, error } = await this.supabase
      .from('bookmarks')
      .upsert({ user_id: userId, vendor_id: vendorId }, { onConflict: 'user_id,vendor_id' })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return toBookmark(data as Row);
  }

  async unsave(userId: string, vendorId: string) {
    const { error } = await this.supabase
      .from('bookmarks')
      .delete()
      .eq('user_id', userId)
      .eq('vendor_id', vendorId);
    if (error) throw new Error(error.message);
  }

  async updateNote(userId: string, vendorId: string, note: string) {
    const { error } = await this.supabase
      .from('bookmarks')
      .update({ note: note || null })
      .eq('user_id', userId)
      .eq('vendor_id', vendorId);
    if (error) throw new Error(error.message);
  }

  async getSavedVendorIds(userId: string) {
    const { data } = await this.supabase
      .from('bookmarks')
      .select('vendor_id')
      .eq('user_id', userId);
    return (data ?? []).map((r: { vendor_id: string }) => r.vendor_id);
  }
}
