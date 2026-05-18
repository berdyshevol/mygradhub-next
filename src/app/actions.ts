'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient, createServiceClient } from '@/infrastructure/supabase/server';
import { SupabaseProfileRepository } from '@/infrastructure/repositories/supabase-profile-repository';
import { SupabasePhotoRepository } from '@/infrastructure/repositories/supabase-photo-repository';
import { SupabaseVendorRepository } from '@/infrastructure/repositories/supabase-vendor-repository';
import { SupabaseBookmarkRepository } from '@/infrastructure/repositories/supabase-bookmark-repository';
import { SupabaseInquiryRepository } from '@/infrastructure/repositories/supabase-inquiry-repository';
import { ResendEmailService } from '@/infrastructure/email/resend-email-service';
import { CreateProfileUseCase } from '@/application/graduation-profile/create-profile';
import { UpdateProfileUseCase } from '@/application/graduation-profile/update-profile';
import { DeleteProfileUseCase } from '@/application/graduation-profile/delete-profile';
import { SubmitInquiryUseCase } from '@/application/inquiry/submit-inquiry';
import type { Vendor } from '@/domain/vendor';
import { VENDOR_CATEGORIES } from '@/domain/vendor';

async function getAuthedUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');
  return { supabase, user };
}

async function getAdminUser() {
  const { supabase, user } = await getAuthedUser();
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail || user.email !== adminEmail) throw new Error('Not admin');
  const service = await createServiceClient();
  return { supabase, service, user };
}

// ── Profile actions ───────────────────────────────────────────────────────────

export async function createProfile(formData: FormData) {
  const { supabase, user } = await getAuthedUser();
  const profiles = new SupabaseProfileRepository(supabase);
  const useCase = new CreateProfileUseCase(profiles);

  const graduationYear = parseInt(formData.get('graduationYear') as string, 10);
  await useCase.execute({
    userId: user.id,
    graduateName: formData.get('graduateName') as string,
    school: formData.get('school') as string,
    graduationYear,
    city: formData.get('city') as string,
    personalNote: (formData.get('personalNote') as string) || undefined,
    whatsNext: (formData.get('whatsNext') as string) || undefined,
  });

  revalidatePath('/dashboard');
  redirect('/dashboard');
}

export async function updateProfile(profileId: string, formData: FormData) {
  const { supabase } = await getAuthedUser();
  const profiles = new SupabaseProfileRepository(supabase);
  const useCase = new UpdateProfileUseCase(profiles);

  const visibility = formData.get('visibility') as 'public' | 'private';
  const passcode = (formData.get('passcode') as string) || null;
  const graduationYear = parseInt(formData.get('graduationYear') as string, 10);

  try {
    await useCase.execute(profileId, {
      graduateName: formData.get('graduateName') as string,
      school: formData.get('school') as string,
      graduationYear,
      city: formData.get('city') as string,
      personalNote: (formData.get('personalNote') as string) || undefined,
      whatsNext: (formData.get('whatsNext') as string) || undefined,
      slug: formData.get('slug') as string,
      visibility,
      passcode: visibility === 'private' ? passcode : null,
    });
  } catch (e: unknown) {
    if (e instanceof Error && e.message === 'SLUG_TAKEN') {
      return { error: 'This URL is already taken. Please choose another.' };
    }
    throw e;
  }

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/edit');
  redirect('/dashboard');
}

export async function deleteProfile(profileId: string) {
  const { supabase } = await getAuthedUser();
  const profiles = new SupabaseProfileRepository(supabase);
  const photos = new SupabasePhotoRepository(supabase);
  const useCase = new DeleteProfileUseCase(profiles, photos);
  await useCase.execute(profileId);
  revalidatePath('/dashboard');
  redirect('/dashboard');
}

export async function deletePhoto(photoId: string, storagePath: string) {
  const { supabase } = await getAuthedUser();
  const photos = new SupabasePhotoRepository(supabase);
  await photos.delete(photoId, storagePath);
  revalidatePath('/dashboard/photos');
  revalidatePath('/dashboard');
}

export async function logOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/');
}

// ── Bookmark actions ──────────────────────────────────────────────────────────

export async function toggleBookmark(vendorId: string, isSaved: boolean) {
  const { supabase, user } = await getAuthedUser();
  const bookmarks = new SupabaseBookmarkRepository(supabase);
  if (isSaved) {
    await bookmarks.unsave(user.id, vendorId);
  } else {
    await bookmarks.save(user.id, vendorId);
  }
  revalidatePath('/bookmarks');
  revalidatePath('/vendors');
}

export async function updateBookmarkNote(vendorId: string, note: string) {
  const { supabase, user } = await getAuthedUser();
  const bookmarks = new SupabaseBookmarkRepository(supabase);
  await bookmarks.updateNote(user.id, vendorId, note);
}

// ── Inquiry action ────────────────────────────────────────────────────────────

export async function submitInquiry(formData: FormData) {
  const supabase = await createServiceClient();
  const inquiries = new SupabaseInquiryRepository(supabase);
  const email = new ResendEmailService();
  const useCase = new SubmitInquiryUseCase(inquiries, email);

  const inquiry = await useCase.execute({
    vendorId: formData.get('vendorId') as string,
    vendorName: formData.get('vendorName') as string,
    senderName: formData.get('senderName') as string,
    senderEmail: formData.get('senderEmail') as string,
    message: formData.get('message') as string,
  });

  return { success: true, inquiryId: inquiry.id };
}

function parseCategory(value: FormDataEntryValue | null): Vendor['category'] {
  const str = value as string;
  if (!VENDOR_CATEGORIES.includes(str as Vendor['category'])) {
    throw new Error(`Invalid category: ${str}`);
  }
  return str as Vendor['category'];
}

// ── Admin vendor actions ──────────────────────────────────────────────────────

async function syncVendorPhotos(
  vendors: SupabaseVendorRepository,
  vendor: Vendor,
  formData: FormData,
) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const submittedPaths: string[] = [];
  let i = 0;
  while (formData.has(`photo_${i}`)) {
    submittedPaths.push(formData.get(`photo_${i}`) as string);
    i++;
  }

  // Delete photos the admin removed
  for (const existing of vendor.photos) {
    if (!submittedPaths.includes(existing.storagePath)) {
      await vendors.deletePhoto(existing.id, existing.storagePath);
    }
  }

  // Add newly uploaded photos
  const existingPaths = new Set(vendor.photos.map(p => p.storagePath));
  const toAdd = submittedPaths.filter(p => !existingPaths.has(p));
  for (let j = 0; j < toAdd.length; j++) {
    const path = toAdd[j];
    const publicUrl = `${supabaseUrl}/storage/v1/object/public/vendor-photos/${path}`;
    await vendors.addPhoto(vendor.id, path, publicUrl, vendor.photos.length + j);
  }
}

export async function adminCreateVendor(formData: FormData) {
  const { service } = await getAdminUser();
  const vendors = new SupabaseVendorRepository(service);
  const tags = (formData.get('specialtyTags') as string)
    .split(',')
    .map(t => t.trim())
    .filter(Boolean);

  const vendor = await vendors.create({
    name: formData.get('name') as string,
    category: parseCategory(formData.get('category')),
    city: formData.get('city') as string,
    specialtyTags: tags,
    bio: (formData.get('bio') as string) || undefined,
    email: (formData.get('email') as string) || undefined,
    phone: (formData.get('phone') as string) || undefined,
    address: (formData.get('address') as string) || undefined,
    yearsInBusiness: formData.get('yearsInBusiness')
      ? parseInt(formData.get('yearsInBusiness') as string, 10)
      : undefined,
  });

  await syncVendorPhotos(vendors, vendor, formData);

  revalidatePath('/admin/vendors');
  revalidatePath('/vendors');
  redirect('/admin/vendors');
}

export async function adminUpdateVendor(vendorId: string, formData: FormData) {
  const { service } = await getAdminUser();
  const vendors = new SupabaseVendorRepository(service);
  const tags = (formData.get('specialtyTags') as string)
    .split(',')
    .map(t => t.trim())
    .filter(Boolean);

  const vendor = await vendors.update(vendorId, {
    name: formData.get('name') as string,
    category: parseCategory(formData.get('category')),
    city: formData.get('city') as string,
    specialtyTags: tags,
    bio: (formData.get('bio') as string) || undefined,
    email: (formData.get('email') as string) || undefined,
    phone: (formData.get('phone') as string) || undefined,
    address: (formData.get('address') as string) || undefined,
    yearsInBusiness: formData.get('yearsInBusiness')
      ? parseInt(formData.get('yearsInBusiness') as string, 10)
      : undefined,
  });

  await syncVendorPhotos(vendors, vendor, formData);

  revalidatePath('/admin/vendors');
  revalidatePath('/vendors');
  revalidatePath(`/vendors/${vendorId}`);
  redirect('/admin/vendors');
}

export async function adminToggleVendorVisibility(vendorId: string, visible: boolean) {
  const { service } = await getAdminUser();
  const vendors = new SupabaseVendorRepository(service);
  await vendors.update(vendorId, { visible });
  revalidatePath('/admin/vendors');
  revalidatePath('/vendors');
}

export async function adminDeleteVendor(vendorId: string) {
  const { service } = await getAdminUser();
  const vendors = new SupabaseVendorRepository(service);
  await vendors.delete(vendorId);
  revalidatePath('/admin/vendors');
  revalidatePath('/vendors');
  redirect('/admin/vendors');
}

export async function adminDeleteInquiry(inquiryId: string) {
  const { service } = await getAdminUser();
  const inquiries = new SupabaseInquiryRepository(service);
  await inquiries.delete(inquiryId);
  revalidatePath('/admin/inquiries');
}

export async function adminMarkInquiryRead(inquiryId: string) {
  const { service } = await getAdminUser();
  const inquiries = new SupabaseInquiryRepository(service);
  await inquiries.markRead(inquiryId);
  revalidatePath('/admin/inquiries');
}
