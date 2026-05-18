'use client';

import Image from 'next/image';
import { useState, useRef, useTransition } from 'react';
import type { Photo } from '@/domain/photo';
import { createClient } from '@/infrastructure/supabase/client';
import { UploadPhotoUseCase } from '@/application/photo/upload-photo';
import { SupabasePhotoRepository } from '@/infrastructure/repositories/supabase-photo-repository';
import { deletePhoto } from '@/app/actions';
import { IconUpload, IconTrash } from '@/components/ui/icons';
import { Toast } from '@/components/ui/toast';

interface Props {
  profileId: string;
  initialPhotos: Photo[];
}

interface UploadState {
  fileName: string;
  progress: 'uploading' | 'done' | 'error';
  error?: string;
}

export function PhotoUploadClient({ profileId, initialPhotos }: Props) {
  const [photos, setPhotos] = useState<Photo[]>(initialPhotos);
  const [uploads, setUploads] = useState<UploadState[]>([]);
  const [confirmDelete, setConfirmDelete] = useState<Photo | null>(null);
  const [isDeleting, startDeleting] = useTransition();
  const [toast, setToast] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const MAX = 50;
  const remaining = MAX - photos.length;

  async function handleFiles(fileList: FileList) {
    const files = Array.from(fileList);
    const supabase = createClient();
    const repo = new SupabasePhotoRepository(supabase);
    const useCase = new UploadPhotoUseCase(repo, supabase);

    const pending: UploadState[] = files.map(f => ({ fileName: f.name, progress: 'uploading' as const }));
    setUploads(pending);

    await Promise.all(
      files.map(async (file, i) => {
        const result = await useCase.execute(profileId, file);
        setUploads(prev => {
          const next = [...prev];
          next[i] = {
            fileName: file.name,
            progress: result.success ? 'done' : 'error',
            error: result.error,
          };
          return next;
        });
        if (result.success && result.photo) {
          setPhotos(prev => [...prev, result.photo!]);
        }
      })
    );

    setTimeout(() => setUploads([]), 2500);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
  }

  async function handleDeleteConfirmed() {
    if (!confirmDelete) return;
    const photo = confirmDelete;
    setConfirmDelete(null);
    startDeleting(async () => {
      await deletePhoto(photo.id, photo.storagePath);
      setPhotos(prev => prev.filter(p => p.id !== photo.id));
      setToast('Photo removed');
    });
  }

  return (
    <div>
      {/* Upload zone */}
      <div
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        style={{
          border: '2px dashed var(--line-strong)',
          borderRadius: 16,
          padding: '28px 20px',
          textAlign: 'center',
          cursor: 'pointer',
          marginBottom: 24,
          background: '#fff',
          transition: 'border-color 0.15s',
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
          multiple
          style={{ display: 'none' }}
          onChange={e => e.target.files && handleFiles(e.target.files)}
        />
        <span style={{ color: 'var(--ink-mute)', marginBottom: 10, display: 'flex' }}><IconUpload size={28} /></span>
        <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 6 }}>Tap to add photos</div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-mute)', lineHeight: 1.5 }}>
          JPG, PNG, WEBP, or HEIC · Max 10 MB each<br />
          {remaining > 0 ? `${photos.length} of ${MAX} photos used` : `You've reached the ${MAX}-photo limit`}
        </div>
      </div>

      {/* Upload progress */}
      {uploads.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
          {uploads.map((u, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 12, background: '#fff', border: `1px solid ${u.progress === 'error' ? '#fca5a5' : 'var(--line)'}` }}>
              <div style={{ flex: 1, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.fileName}</div>
              {u.progress === 'uploading' && <span className="mg-spinner" style={{ borderTopColor: 'var(--terracotta)', borderColor: 'var(--line)', width: 16, height: 16 }} />}
              {u.progress === 'done' && <span style={{ color: 'var(--sage)', fontSize: 13 }}>✓</span>}
              {u.progress === 'error' && <span style={{ color: '#dc2626', fontSize: 12 }}>{u.error}</span>}
            </div>
          ))}
        </div>
      )}

      {/* Photo grid */}
      {photos.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {photos.map(photo => (
            <div key={photo.id} style={{ position: 'relative', aspectRatio: '1', borderRadius: 12, overflow: 'hidden', background: 'var(--champagne-soft)' }}>
              <Image src={photo.publicUrl} alt="" fill style={{ objectFit: 'cover' }} sizes="(max-width: 430px) 33vw, 140px" />
              <button
                onClick={() => setConfirmDelete(photo)}
                style={{ position: 'absolute', top: 6, right: 6, width: 28, height: 28, borderRadius: '50%', background: 'rgba(0,0,0,0.55)', border: 0, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                aria-label="Delete photo"
              >
                <IconTrash size={13} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--ink-mute)', fontSize: 14 }}>
          No photos yet. Add your first one above.
        </div>
      )}

      {/* Delete confirm dialog */}
      {confirmDelete && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          <div className="mg-card" style={{ width: '100%', maxWidth: 430, borderRadius: '22px 22px 0 0', padding: 24 }}>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 20, margin: '0 0 8px' }}>Remove this photo?</p>
            <p style={{ fontSize: 14, color: 'var(--ink-mute)', margin: '0 0 20px', lineHeight: 1.5 }}>This will permanently delete the photo from your gallery.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setConfirmDelete(null)} className="mg-btn mg-btn--ghost" style={{ flex: 1 }}>Cancel</button>
              <button onClick={handleDeleteConfirmed} className="mg-btn mg-btn--danger" disabled={isDeleting} style={{ flex: 1 }}>
                {isDeleting ? <span className="mg-spinner" /> : 'Remove'}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </div>
  );
}
