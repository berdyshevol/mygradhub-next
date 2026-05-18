import type { SupabaseClient } from '@supabase/supabase-js';
import type {
  Vendor,
  VendorPhoto,
  VendorRepository,
  VendorFilters,
  CreateVendorInput,
  UpdateVendorInput,
} from '@/domain/vendor';

type VendorRow = {
  id: string;
  name: string;
  category: string;
  city: string;
  specialty_tags: string[];
  bio: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  years_in_business: number | null;
  visible: boolean;
  created_at: string;
  updated_at: string;
  vendor_photos: PhotoRow[];
};

type PhotoRow = {
  id: string;
  vendor_id: string;
  storage_path: string;
  public_url: string;
  display_order: number;
};

function toPhotoModel(row: PhotoRow): VendorPhoto {
  return {
    id: row.id,
    vendorId: row.vendor_id,
    storagePath: row.storage_path,
    publicUrl: row.public_url,
    displayOrder: row.display_order,
  };
}

function toModel(row: VendorRow): Vendor {
  return {
    id: row.id,
    name: row.name,
    category: row.category as Vendor['category'],
    city: row.city,
    specialtyTags: row.specialty_tags ?? [],
    bio: row.bio ?? undefined,
    email: row.email ?? undefined,
    phone: row.phone ?? undefined,
    address: row.address ?? undefined,
    yearsInBusiness: row.years_in_business ?? undefined,
    visible: row.visible,
    photos: (row.vendor_photos ?? [])
      .sort((a, b) => a.display_order - b.display_order)
      .map(toPhotoModel),
    createdAt: new Date(row.created_at),
    updatedAt: new Date(row.updated_at),
  };
}

export class SupabaseVendorRepository implements VendorRepository {
  constructor(private readonly supabase: SupabaseClient) {}

  async list(filters?: VendorFilters, onlyVisible = true) {
    let query = this.supabase
      .from('vendors')
      .select('*, vendor_photos(*)')
      .order('name');

    if (onlyVisible) query = query.eq('visible', true);
    if (filters?.category && filters.category !== 'All') {
      query = query.eq('category', filters.category);
    }
    if (filters?.city) query = query.eq('city', filters.city);
    if (filters?.search) {
      const escaped = filters.search.replace(/[%_\\]/g, '\\$&');
      query = query.ilike('name', `%${escaped}%`);
    }

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return (data as VendorRow[]).map(toModel);
  }

  async findById(id: string) {
    const { data, error } = await this.supabase
      .from('vendors')
      .select('*, vendor_photos(*)')
      .eq('id', id)
      .single();
    if (error && error.code !== 'PGRST116') throw new Error(error.message);
    return data ? toModel(data as VendorRow) : null;
  }

  async listCities() {
    const { data } = await this.supabase
      .from('vendors')
      .select('city')
      .eq('visible', true);
    const cities = [...new Set((data ?? []).map((r: { city: string }) => r.city))];
    return cities.sort();
  }

  async create(input: CreateVendorInput) {
    const { data, error } = await this.supabase
      .from('vendors')
      .insert({
        name: input.name,
        category: input.category,
        city: input.city,
        specialty_tags: input.specialtyTags ?? [],
        bio: input.bio ?? null,
        email: input.email ?? null,
        phone: input.phone ?? null,
        address: input.address ?? null,
        years_in_business: input.yearsInBusiness ?? null,
      })
      .select('*, vendor_photos(*)')
      .single();
    if (error) throw new Error(error.message);
    return toModel(data as VendorRow);
  }

  async update(id: string, input: UpdateVendorInput) {
    const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (input.name !== undefined) updates.name = input.name;
    if (input.category !== undefined) updates.category = input.category;
    if (input.city !== undefined) updates.city = input.city;
    if (input.specialtyTags !== undefined) updates.specialty_tags = input.specialtyTags;
    if ('bio' in input) updates.bio = input.bio ?? null;
    if ('email' in input) updates.email = input.email ?? null;
    if ('phone' in input) updates.phone = input.phone ?? null;
    if ('address' in input) updates.address = input.address ?? null;
    if ('yearsInBusiness' in input) updates.years_in_business = input.yearsInBusiness ?? null;
    if (input.visible !== undefined) updates.visible = input.visible;

    const { data, error } = await this.supabase
      .from('vendors')
      .update(updates)
      .eq('id', id)
      .select('*, vendor_photos(*)')
      .single();
    if (error) throw new Error(error.message);
    return toModel(data as VendorRow);
  }

  async delete(id: string) {
    const { error } = await this.supabase.from('vendors').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }

  async addPhoto(vendorId: string, storagePath: string, publicUrl: string, displayOrder: number) {
    const { data, error } = await this.supabase
      .from('vendor_photos')
      .insert({ vendor_id: vendorId, storage_path: storagePath, public_url: publicUrl, display_order: displayOrder })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return toPhotoModel(data as PhotoRow);
  }

  async deletePhoto(photoId: string, storagePath: string) {
    await this.supabase.storage.from('vendor-photos').remove([storagePath]);
    const { error } = await this.supabase.from('vendor_photos').delete().eq('id', photoId);
    if (error) throw new Error(error.message);
  }

  async reorderPhotos(vendorId: string, photoIds: string[]) {
    await Promise.all(
      photoIds.map((id, index) =>
        this.supabase
          .from('vendor_photos')
          .update({ display_order: index })
          .eq('id', id)
          .eq('vendor_id', vendorId)
      )
    );
  }
}
