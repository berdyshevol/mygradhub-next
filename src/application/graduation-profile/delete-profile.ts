import type { ProfileRepository } from '@/domain/graduation-profile';
import type { PhotoRepository } from '@/domain/photo';

export class DeleteProfileUseCase {
  constructor(
    private readonly profiles: ProfileRepository,
    private readonly photos: PhotoRepository
  ) {}

  async execute(profileId: string) {
    await this.photos.deleteAllForProfile(profileId);
    await this.profiles.delete(profileId);
  }
}
