'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { VendorPhoto } from '@/domain/vendor';
import { IconClose } from '@/components/ui/icons';

interface Props {
  photos: VendorPhoto[];
}

export function VendorPortfolio({ photos }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visiblePhotos = showAll ? photos : photos.slice(0, 6);
  const hasMore = !showAll && photos.length > 6;

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
        {visiblePhotos.map((photo, i) => (
          <button
            key={photo.id}
            onClick={() => setLightboxIndex(i)}
            style={{
              aspectRatio: i === 0 ? '1' : '1',
              borderRadius: 10,
              overflow: 'hidden',
              position: 'relative',
              background: 'var(--champagne)',
              border: 0,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <Image
              src={photo.publicUrl}
              alt=""
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 430px) 33vw, 140px"
              loading={i < 3 ? 'eager' : 'lazy'}
            />
          </button>
        ))}
      </div>

      {hasMore && (
        <button
          onClick={() => setShowAll(true)}
          style={{ display: 'block', width: '100%', marginTop: 12, padding: '12px', textAlign: 'center', fontSize: 14, color: 'var(--terracotta)', background: 'none', border: '1px solid var(--terracotta)', borderRadius: 12, cursor: 'pointer', fontWeight: 500 }}
        >
          See all {photos.length} photos
        </button>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="mg-lightbox"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            style={{ position: 'absolute', top: 20, right: 20, background: 'rgba(255,255,255,0.15)', border: 0, borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}
            aria-label="Close"
          >
            <IconClose size={20} />
          </button>
          <div style={{ width: '90vw', maxWidth: 600, maxHeight: '80vh', position: 'relative' }} onClick={e => e.stopPropagation()}>
            <Image
              src={photos[lightboxIndex].publicUrl}
              alt=""
              width={600}
              height={600}
              style={{ width: '100%', height: 'auto', maxHeight: '80vh', objectFit: 'contain', borderRadius: 12 }}
            />
            {photos.length > 1 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
                <button
                  onClick={() => setLightboxIndex(i => i !== null && i > 0 ? i - 1 : photos.length - 1)}
                  style={{ background: 'rgba(255,255,255,0.15)', border: 0, borderRadius: 999, padding: '8px 16px', color: '#fff', cursor: 'pointer' }}
                >← Prev</button>
                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, alignSelf: 'center' }}>{lightboxIndex + 1} / {photos.length}</span>
                <button
                  onClick={() => setLightboxIndex(i => i !== null && i < photos.length - 1 ? i + 1 : 0)}
                  style={{ background: 'rgba(255,255,255,0.15)', border: 0, borderRadius: 999, padding: '8px 16px', color: '#fff', cursor: 'pointer' }}
                >Next →</button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
