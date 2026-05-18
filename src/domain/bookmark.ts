export interface Bookmark {
  id: string;
  userId: string;
  vendorId: string;
  note?: string;
  createdAt: Date;
}

export interface BookmarkedVendor extends Bookmark {
  vendor: {
    id: string;
    name: string;
    category: string;
    city: string;
    specialtyTags: string[];
    coverPhotoUrl?: string;
    visible: boolean;
  };
}

export interface BookmarkRepository {
  listByUser(userId: string): Promise<BookmarkedVendor[]>;
  findByUserAndVendor(userId: string, vendorId: string): Promise<Bookmark | null>;
  save(userId: string, vendorId: string): Promise<Bookmark>;
  unsave(userId: string, vendorId: string): Promise<void>;
  updateNote(userId: string, vendorId: string, note: string): Promise<void>;
  getSavedVendorIds(userId: string): Promise<string[]>;
}
