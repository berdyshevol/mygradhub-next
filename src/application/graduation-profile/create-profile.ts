import bcrypt from 'bcryptjs';
import slugify from 'slugify';
import type { ProfileRepository } from '@/domain/graduation-profile';

interface Input {
  userId: string;
  graduateName: string;
  school: string;
  graduationYear: number;
  city: string;
  personalNote?: string;
  whatsNext?: string;
  passcode?: string;
}

export class CreateProfileUseCase {
  constructor(private readonly profiles: ProfileRepository) {}

  async execute(input: Input) {
    const existing = await this.profiles.findByUserId(input.userId);
    if (existing) return existing;

    const baseSlug = slugify(input.graduateName, { lower: true, strict: true });
    let slug = baseSlug;
    let suffix = 1;
    while (await this.profiles.isSlugTaken(slug)) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const passcodeHash = input.passcode
      ? await bcrypt.hash(input.passcode, 10)
      : undefined;

    return this.profiles.create(
      {
        userId: input.userId,
        slug,
        graduateName: input.graduateName,
        school: input.school,
        graduationYear: input.graduationYear,
        city: input.city,
        personalNote: input.personalNote,
        whatsNext: input.whatsNext,
      },
      passcodeHash
    );
  }
}
