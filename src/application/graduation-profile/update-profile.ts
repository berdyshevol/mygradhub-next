import bcrypt from 'bcryptjs';
import type { ProfileRepository, UpdateProfileInput } from '@/domain/graduation-profile';

interface Input extends UpdateProfileInput {
  passcode?: string | null;
}

export class UpdateProfileUseCase {
  constructor(private readonly profiles: ProfileRepository) {}

  async execute(profileId: string, input: Input) {
    if (input.slug) {
      const taken = await this.profiles.isSlugTaken(input.slug, profileId);
      if (taken) throw new Error('SLUG_TAKEN');
    }

    let passcodeHash: string | null | undefined = undefined;
    if (input.passcode !== undefined) {
      passcodeHash = input.passcode ? await bcrypt.hash(input.passcode, 10) : null;
    }

    const { passcode, ...updateFields } = input;
    void passcode;
    return this.profiles.update(profileId, updateFields, passcodeHash);
  }
}
