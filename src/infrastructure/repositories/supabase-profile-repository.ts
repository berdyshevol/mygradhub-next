import type { SupabaseClient } from '@supabase/supabase-js';
import bcrypt from 'bcryptjs';
import type {
  GraduationProfile,
  ProfileRepository,
  CreateProfileInput,
  UpdateProfileInput,
} from '@/domain/graduation-profile';

type Row = {
  id: string;
  user_id: string;
  slug: string;
  graduate_name: string;
  school: string;
  graduation_year: number;
  city: string;
  personal_note: string | null;
  whats_next: string | null;
  visibility: 'public' | 'private';
  passcode_hash: string | null;
  created_at: string;
  updated_at: string;
};

function toModel(row: Row): GraduationProfile {
  return {
    id: row.id,
    userId: row.user_id,
    slug: row.slug,
    graduateName: row.graduate_name,
    school: row.school,
    graduationYear: row.graduation_year,
    city: row.city,
    personalNote: row.personal_note ?? undefined,
    whatsNext: row.whats_next ?? undefined,
    visibility: row.visibility,
    hasPasscode: row.passcode_hash !== null,
    createdAt: new Date(row.created_at),
    updatedAt: new Date(row.updated_at),
  };
}

export class SupabaseProfileRepository implements ProfileRepository {
  constructor(private readonly supabase: SupabaseClient) {}

  async findById(id: string) {
    const { data } = await this.supabase
      .from('graduation_profiles')
      .select('*')
      .eq('id', id)
      .single();
    return data ? toModel(data as Row) : null;
  }

  async findByUserId(userId: string) {
    const { data } = await this.supabase
      .from('graduation_profiles')
      .select('*')
      .eq('user_id', userId)
      .single();
    return data ? toModel(data as Row) : null;
  }

  async findBySlug(slug: string) {
    const { data } = await this.supabase
      .from('graduation_profiles')
      .select('*')
      .eq('slug', slug)
      .single();
    return data ? toModel(data as Row) : null;
  }

  async isSlugTaken(slug: string, excludeId?: string) {
    let query = this.supabase
      .from('graduation_profiles')
      .select('id')
      .eq('slug', slug);
    if (excludeId) query = query.neq('id', excludeId);
    const { data } = await query;
    return (data?.length ?? 0) > 0;
  }

  async create(input: CreateProfileInput, passcodeHash?: string) {
    const { data, error } = await this.supabase
      .from('graduation_profiles')
      .insert({
        user_id: input.userId,
        slug: input.slug,
        graduate_name: input.graduateName,
        school: input.school,
        graduation_year: input.graduationYear,
        city: input.city,
        personal_note: input.personalNote ?? null,
        whats_next: input.whatsNext ?? null,
        passcode_hash: passcodeHash ?? null,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return toModel(data as Row);
  }

  async update(id: string, input: UpdateProfileInput, passcodeHash?: string | null) {
    const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (input.slug !== undefined) updates.slug = input.slug;
    if (input.graduateName !== undefined) updates.graduate_name = input.graduateName;
    if (input.school !== undefined) updates.school = input.school;
    if (input.graduationYear !== undefined) updates.graduation_year = input.graduationYear;
    if (input.city !== undefined) updates.city = input.city;
    if ('personalNote' in input) updates.personal_note = input.personalNote ?? null;
    if ('whatsNext' in input) updates.whats_next = input.whatsNext ?? null;
    if (input.visibility !== undefined) updates.visibility = input.visibility;
    if (passcodeHash !== undefined) updates.passcode_hash = passcodeHash;

    const { data, error } = await this.supabase
      .from('graduation_profiles')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return toModel(data as Row);
  }

  async delete(id: string) {
    const { error } = await this.supabase
      .from('graduation_profiles')
      .delete()
      .eq('id', id);
    if (error) throw new Error(error.message);
  }

  async verifyPasscode(id: string, passcode: string) {
    const { data } = await this.supabase
      .from('graduation_profiles')
      .select('passcode_hash')
      .eq('id', id)
      .single();
    if (!data?.passcode_hash) return false;
    return bcrypt.compare(passcode, data.passcode_hash);
  }
}
