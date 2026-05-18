export interface Photo {
  id: string;
  profileId: string;
  storagePath: string;
  publicUrl: string;
  displayOrder: number;
  createdAt: Date;
}

export interface PhotoRepository {
  listByProfile(profileId: string): Promise<Photo[]>;
  countByProfile(profileId: string): Promise<number>;
  add(profileId: string, storagePath: string, displayOrder: number): Promise<Photo>;
  delete(id: string, storagePath: string): Promise<void>;
  deleteAllForProfile(profileId: string): Promise<void>;
}
