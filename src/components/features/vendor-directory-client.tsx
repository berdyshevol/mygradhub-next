'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo, useTransition, useRef, useEffect } from 'react';
import type { Vendor } from '@/domain/vendor';
import { VENDOR_CATEGORIES } from '@/domain/vendor';
import { toggleBookmark } from '@/app/actions';
import { IconBookmark, IconPin, IconSearch } from '@/components/ui/icons';
import { Toast } from '@/components/ui/toast';
import { useRouter } from 'next/navigation';

interface Props {
  vendors: Vendor[];
  cities: string[];
  isLoggedIn: boolean;
  initialSavedIds: string[];
}

export function VendorDirectoryClient({ vendors, cities, isLoggedIn, initialSavedIds }: Props) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [city, setCity] = useState<string>('All cities');
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set(initialSavedIds));
  const [, startTransition] = useTransition();
  const [toast, setToast] = useState('');
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current); }, []);

  const categories = ['All', ...VENDOR_CATEGORIES];

  const filtered = useMemo(() => {
    return vendors.filter(v => {
      const matchCat = category === 'All' || v.category === category;
      const matchCity = city === 'All cities' || v.city === city;
      const matchSearch = !search || v.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchCity && matchSearch;
    });
  }, [vendors, category, city, search]);

  function handleBookmark(e: React.MouseEvent, vendorId: string) {
    e.preventDefault();
    if (!isLoggedIn) {
      setToast('Log in to save vendors');
      redirectTimerRef.current = setTimeout(() => router.push('/login?next=/vendors'), 1500);
      return;
    }
    const isSaved = savedIds.has(vendorId);
    setSavedIds(prev => {
      const next = new Set(prev);
      if (isSaved) next.delete(vendorId); else next.add(vendorId);
      return next;
    });
    startTransition(async () => {
      try {
        await toggleBookmark(vendorId, isSaved);
      } catch {
        setSavedIds(prev => {
          const next = new Set(prev);
          if (isSaved) next.add(vendorId); else next.delete(vendorId);
          return next;
        });
        setToast('Something went wrong. Please try again.');
      }
    });
  }

  return (
    <div>
      {/* Search */}
      <div style={{ padding: '12px 20px' }}>
        <div style={{ height: 48, borderRadius: 14, background: '#fff', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10 }}>
          <IconSearch size={18} />
          <input
            style={{ border: 0, outline: 0, background: 'transparent', flex: 1, fontFamily: 'var(--sans)', fontSize: 15 }}
            placeholder="Search photographers, florists…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* City selector */}
      {cities.length > 0 && (
        <div style={{ padding: '4px 20px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <IconPin size={14} />
          <select
            value={city}
            onChange={e => setCity(e.target.value)}
            style={{ border: 0, outline: 0, background: 'transparent', fontFamily: 'var(--sans)', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: 'var(--ink)' }}
          >
            <option value="All cities">All cities</option>
            {cities.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      )}

      {/* Category chips */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '4px 20px 4px', scrollbarWidth: 'none' }}>
        {categories.map(c => (
          <button
            key={c}
            className={`mg-chip ${category === c ? 'mg-chip--active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Count */}
      <div style={{ padding: '16px 20px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontSize: 13, color: 'var(--ink-mute)' }}>
          <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{filtered.length}</span>{' '}
          {category === 'All' ? 'vendors' : category.toLowerCase() + 's'}
          {city !== 'All cities' ? ` in ${city.split(',')[0]}` : ''}
        </div>
      </div>

      {/* Vendor list */}
      {vendors.length === 0 ? (
        <div style={{ padding: '48px 20px', textAlign: 'center', color: 'var(--ink-mute)', fontSize: 15 }}>
          No vendors yet — check back soon.
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ padding: '48px 20px', textAlign: 'center' }}>
          <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 8 }}>
            No vendors found{city !== 'All cities' ? ` in ${city.split(',')[0]}` : ''}
            {category !== 'All' ? ` for ${category}` : ''}
          </div>
          <button
            onClick={() => { setCategory('All'); setCity('All cities'); setSearch(''); }}
            style={{ fontSize: 13, color: 'var(--terracotta)', background: 'none', border: 0, cursor: 'pointer', textDecoration: 'underline' }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div style={{ padding: '4px 20px 80px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map(v => {
            const coverPhoto = v.photos[0];
            const isSaved = savedIds.has(v.id);
            return (
              <Link
                key={v.id}
                href={`/vendors/${v.id}`}
                className="mg-card"
                style={{ padding: 10, borderRadius: 18, display: 'flex', gap: 12, textDecoration: 'none', color: 'inherit' }}
              >
                <div style={{ width: 100, height: 100, borderRadius: 12, overflow: 'hidden', flexShrink: 0, position: 'relative', background: 'var(--champagne)' }}>
                  {coverPhoto && <Image src={coverPhoto.publicUrl} alt={v.name} fill style={{ objectFit: 'cover' }} sizes="100px" />}
                </div>
                <div style={{ flex: 1, minWidth: 0, padding: '4px 4px 4px 0', position: 'relative' }}>
                  <button
                    onClick={e => handleBookmark(e, v.id)}
                    style={{ position: 'absolute', top: -2, right: 0, cursor: 'pointer', color: isSaved ? 'var(--terracotta)' : 'var(--ink-mute)', background: 'none', border: 0, padding: 0 }}
                    aria-label={isSaved ? 'Remove bookmark' : 'Save vendor'}
                  >
                    <IconBookmark size={20} fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--terracotta)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{v.category}</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 18, lineHeight: 1.15, marginTop: 4, paddingRight: 24 }}>{v.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <IconPin size={11} /> {v.city.split(',')[0]}
                  </div>
                  {v.specialtyTags.length > 0 && (
                    <div style={{ display: 'flex', gap: 5, marginTop: 8, flexWrap: 'wrap' }}>
                      {v.specialtyTags.slice(0, 3).map(t => (
                        <span key={t} style={{ fontSize: 11, padding: '3px 8px', borderRadius: 999, background: 'var(--champagne-soft)', color: 'var(--ink-soft)' }}>{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </div>
  );
}
