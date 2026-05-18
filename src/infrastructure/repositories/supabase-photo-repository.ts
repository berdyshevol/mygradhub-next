import type { SupabaseClient } from '@supabase/supabase-js';
import type { Photo, PhotoRepository } from '@/domain/photo';

type Row = {
  id: string;
  profile_id: string;
  storage_path: string;
  public_url?: string;
  display_order: number;
  created_at: string;
};

export class SupabasePhotoRepository implements PhotoRepository {
  constructor(private readonly supabase: SupabaseClient) {}

  private getPublicUrl(storagePath: string): string {
    const { data } = this.supabase.storage
      .from('profile-photos')
      .getPublicUrl(storagePath);
    return data.publicUrl;
  }

  private toModel(row: Row): Photo {
    return {
      id: row.id,
      profileId: row.profile_id,
      storagePath: row.storage_path,
      publicUrl: row.public_url ?? this.getPublicUrl(row.storage_path),
      displayOrder: row.display_order,
      createdAt: new Date(row.created_at),
    };
  }

  async listByProfile(profileId: string) {
    const { data, error } = await this.supabase
      .from('photos')
      .select('*')
      .eq('profile_id', profileId)
      .order('display_order');
    if (error) throw new Error(error.message);
    return (data as Row[]).map(r => this.toModel(r));
  }

  async countByProfile(profileId: string) {
    const { count } = await this.supabase
      .from('photos')
      .select('id', { count: 'exact', head: true })
      .eq('profile_id', profileId);
    return count ?? 0;
  }

  async add(profileId: string, storagePath: string, displayOrder: number) {
    const publicUrl = this.getPublicUrl(storagePath);
    const { data, error } = await this.supabase
      .from('photos')
      .insert({ profile_id: profileId, storage_path: storagePath, public_url: publicUrl, display_order: displayOrder })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return this.toModel(data as Row);
  }

  async delete(id: string, storagePath: string) {
    await this.supabase.storage.from('profile-photos').remove([storagePath]);
    const { error } = await this.supabase.from('photos').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }

  async deleteAllForProfile(profileId: string) {
    const photos = await this.listByProfile(profileId);
    if (photos.length > 0) {
      await this.supabase.storage
        .from('profile-photos')
        .remove(photos.map(p => p.storagePath));
    }
    await this.supabase.from('photos').delete().eq('profile_id', profileId);
  }
}
