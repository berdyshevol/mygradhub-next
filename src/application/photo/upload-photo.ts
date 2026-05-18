import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhotoRepository } from '@/domain/photo';

const MAX_PHOTOS = 50;
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];

export interface UploadResult {
  success: boolean;
  photo?: Awaited<ReturnType<PhotoRepository['add']>>;
  error?: string;
  fileName?: string;
}

export class UploadPhotoUseCase {
  constructor(
    private readonly photos: PhotoRepository,
    private readonly supabase: SupabaseClient
  ) {}

  async execute(profileId: string, file: File): Promise<UploadResult> {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return {
        success: false,
        error: 'Unsupported file type. Please upload a JPG, PNG, WEBP, or HEIC file.',
        fileName: file.name,
      };
    }

    if (file.size > MAX_FILE_SIZE) {
      return {
        success: false,
        error: `This file is too large. Maximum size is 10 MB.`,
        fileName: file.name,
      };
    }

    const count = await this.photos.countByProfile(profileId);
    if (count >= MAX_PHOTOS) {
      return {
        success: false,
        error: "You've reached the 50-photo limit.",
        fileName: file.name,
      };
    }

    const ext = file.name.split('.').pop() ?? 'jpg';
    const storagePath = `${profileId}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: uploadError } = await this.supabase.storage
      .from('profile-photos')
      .upload(storagePath, file, { contentType: file.type });

    if (uploadError) {
      return { success: false, error: 'Upload failed. Please try again.', fileName: file.name };
    }

    const photo = await this.photos.add(profileId, storagePath, count);
    return { success: true, photo };
  }
}
