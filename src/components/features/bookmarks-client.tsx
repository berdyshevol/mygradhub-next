'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useTransition, useRef, useEffect } from 'react';
import type { BookmarkedVendor } from '@/domain/bookmark';
import { toggleBookmark, updateBookmarkNote } from '@/app/actions';
import { IconBookmark, IconPin } from '@/components/ui/icons';

interface Props {
  initialBookmarks: BookmarkedVendor[];
}

export function BookmarksClient({ initialBookmarks }: Props) {
  const [bookmarks, setBookmarks] = useState<BookmarkedVendor[]>(initialBookmarks);
  const [category, setCategory] = useState('All');
  const [, startTransition] = useTransition();

  const presentCategories = ['All', ...Array.from(new Set(bookmarks.map(b => b.vendor.category))).filter(Boolean)];

  const filtered = category === 'All'
    ? bookmarks
    : bookmarks.filter(b => b.vendor.category === category);

  function handleRemove(vendorId: string) {
    const removed = bookmarks.find(b => b.vendorId === vendorId);
    setBookmarks(prev => prev.filter(b => b.vendorId !== vendorId));
    startTransition(async () => {
      try {
        await toggleBookmark(vendorId, true);
      } catch {
        if (removed) setBookmarks(prev => [...prev, removed]);
      }
    });
  }

  return (
    <div>
      {/* Category filter */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '4px 20px 12px', scrollbarWidth: 'none' }}>
        {presentCategories.map(c => (
          <button
            key={c}
            className={`mg-chip ${category === c ? 'mg-chip--active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div style={{ padding: '0 20px 80px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filtered.length === 0 ? (
          <div style={{ padding: '32px 0', textAlign: 'center', color: 'var(--ink-mute)', fontSize: 14 }}>
            No {category.toLowerCase()} vendors saved.
          </div>
        ) : (
          filtered.map(bm => (
            <BookmarkCard
              key={bm.id}
              bookmark={bm}
              onRemove={() => handleRemove(bm.vendorId)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function BookmarkCard({ bookmark: bm, onRemove }: { bookmark: BookmarkedVendor; onRemove: () => void }) {
  const [note, setNote] = useState(bm.note ?? '');
  const [saved, setSaved] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleNoteChange(val: string) {
    if (val.length > 280) return;
    setNote(val);
    setSaved(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      await updateBookmarkNote(bm.vendorId, val);
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    }, 1000);
  }

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const vendor = bm.vendor;
  const isUnavailable = !vendor.visible;

  return (
    <div className="mg-card" style={{ borderRadius: 18, overflow: 'hidden' }}>
      <Link
        href={isUnavailable ? '#' : `/vendors/${bm.vendorId}`}
        style={{ display: 'flex', gap: 12, padding: 12, textDecoration: 'none', color: 'inherit' }}
      >
        <div style={{ width: 88, height: 88, borderRadius: 12, overflow: 'hidden', flexShrink: 0, position: 'relative', background: 'var(--champagne)' }}>
          {vendor.coverPhotoUrl && !isUnavailable && (
            <Image src={vendor.coverPhotoUrl} alt={vendor.name} fill style={{ objectFit: 'cover' }} sizes="88px" />
          )}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              {isUnavailable ? (
                <div style={{ fontSize: 13, color: 'var(--ink-mute)', fontStyle: 'italic' }}>Vendor no longer available</div>
              ) : (
                <>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--terracotta)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{vendor.category}</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 18, lineHeight: 1.15, marginTop: 4 }}>{vendor.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <IconPin size={11} /> {vendor.city.split(',')[0]}
                  </div>
                </>
              )}
            </div>
            <button
              onClick={e => { e.preventDefault(); onRemove(); }}
              style={{ color: 'var(--terracotta)', background: 'none', border: 0, cursor: 'pointer', padding: '2px 4px', flexShrink: 0 }}
              aria-label="Remove bookmark"
            >
              <IconBookmark size={20} fill="currentColor" />
            </button>
          </div>
        </div>
      </Link>

      {/* Note area */}
      <div style={{ borderTop: '1px solid var(--line)', padding: '10px 14px 12px' }}>
        <textarea
          value={note}
          onChange={e => handleNoteChange(e.target.value)}
          placeholder="Add a private note…"
          rows={note ? undefined : 1}
          style={{
            width: '100%',
            border: 0,
            outline: 0,
            background: 'transparent',
            fontFamily: 'var(--serif)',
            fontSize: 14,
            fontStyle: note ? 'italic' : 'normal',
            color: 'var(--ink-soft)',
            resize: 'none',
            lineHeight: 1.5,
          }}
          maxLength={280}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 }}>
          <span style={{ fontSize: 11, color: 'var(--ink-mute)' }}>{note.length}/280</span>
          {saved && <span style={{ fontSize: 11, color: 'var(--sage)' }}>Saved</span>}
        </div>
      </div>
    </div>
  );
}
