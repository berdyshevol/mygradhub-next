export const VENDOR_CATEGORIES = ['Photographer', 'Florist', 'Catering', 'Venue', 'Cake', 'Music'] as const;
export type VendorCategory = typeof VENDOR_CATEGORIES[number];

export interface VendorPhoto {
  id: string;
  vendorId: string;
  storagePath: string;
  publicUrl: string;
  displayOrder: number;
}

export interface Vendor {
  id: string;
  name: string;
  category: VendorCategory;
  city: string;
  specialtyTags: string[];
  bio?: string;
  email?: string;
  phone?: string;
  address?: string;
  yearsInBusiness?: number;
  visible: boolean;
  photos: VendorPhoto[];
  createdAt: Date;
  updatedAt: Date;
}

export interface VendorFilters {
  search?: string;
  category?: VendorCategory | 'All';
  city?: string;
}

export interface CreateVendorInput {
  name: string;
  category: VendorCategory;
  city: string;
  specialtyTags?: string[];
  bio?: string;
  email?: string;
  phone?: string;
  address?: string;
  yearsInBusiness?: number;
}

export interface UpdateVendorInput extends Partial<CreateVendorInput> {
  visible?: boolean;
}

export interface VendorRepository {
  list(filters?: VendorFilters, onlyVisible?: boolean): Promise<Vendor[]>;
  findById(id: string): Promise<Vendor | null>;
  listCities(): Promise<string[]>;
  create(input: CreateVendorInput): Promise<Vendor>;
  update(id: string, input: UpdateVendorInput): Promise<Vendor>;
  delete(id: string): Promise<void>;
  addPhoto(vendorId: string, storagePath: string, publicUrl: string, displayOrder: number): Promise<VendorPhoto>;
  deletePhoto(photoId: string, storagePath: string): Promise<void>;
  reorderPhotos(vendorId: string, photoIds: string[]): Promise<void>;
}
