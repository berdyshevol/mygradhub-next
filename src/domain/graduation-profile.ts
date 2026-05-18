export type Visibility = 'public' | 'private';

export interface GraduationProfile {
  id: string;
  userId: string;
  slug: string;
  graduateName: string;
  school: string;
  graduationYear: number;
  city: string;
  personalNote?: string;
  whatsNext?: string;
  visibility: Visibility;
  hasPasscode: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProfileInput {
  userId: string;
  slug: string;
  graduateName: string;
  school: string;
  graduationYear: number;
  city: string;
  personalNote?: string;
  whatsNext?: string;
}

export interface UpdateProfileInput {
  slug?: string;
  graduateName?: string;
  school?: string;
  graduationYear?: number;
  city?: string;
  personalNote?: string;
  whatsNext?: string;
  visibility?: Visibility;
  passcode?: string | null;
}

export interface ProfileRepository {
  findById(id: string): Promise<GraduationProfile | null>;
  findByUserId(userId: string): Promise<GraduationProfile | null>;
  findBySlug(slug: string): Promise<GraduationProfile | null>;
  isSlugTaken(slug: string, excludeId?: string): Promise<boolean>;
  create(input: CreateProfileInput, passcodeHash?: string): Promise<GraduationProfile>;
  update(id: string, input: UpdateProfileInput, passcodeHash?: string | null): Promise<GraduationProfile>;
  delete(id: string): Promise<void>;
  verifyPasscode(id: string, passcode: string): Promise<boolean>;
}
