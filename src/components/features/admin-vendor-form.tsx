'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useTransition, useRef } from 'react';
import type { Vendor } from '@/domain/vendor';
import { VENDOR_CATEGORIES } from '@/domain/vendor';
import { adminCreateVendor, adminUpdateVendor } from '@/app/actions';
import { createClient } from '@/infrastructure/supabase/client';
import { IconBack, IconPlus, IconTrash } from '@/components/ui/icons';

interface Props {
  vendor: Vendor | null;
}

interface TempPhoto {
  id: string;
  url: string;
  storagePath: string;
  isNew: boolean;
}

export function AdminVendorForm({ vendor }: Props) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState('');
  const [photos, setPhotos] = useState<TempPhoto[]>(
    (vendor?.photos ?? []).map(p => ({ id: p.id, url: p.publicUrl, storagePath: p.storagePath, isNew: false }))
  );
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handlePhotoUpload(files: FileList) {
    setUploading(true);
    const supabase = createClient();
    for (const file of Array.from(files)) {
      const path = `vendors/${Date.now()}-${Math.random().toString(36).slice(2)}.${file.name.split('.').pop()}`;
      const { error: uploadErr } = await supabase.storage.from('vendor-photos').upload(path, file);
      if (!uploadErr) {
        const { data } = supabase.storage.from('vendor-photos').getPublicUrl(path);
        setPhotos(prev => [...prev, { id: `new-${Date.now()}`, url: data.publicUrl, storagePath: path, isNew: true }]);
      }
    }
    setUploading(false);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      if (vendor) {
        await adminUpdateVendor(vendor.id, formData);
      } else {
        await adminCreateVendor(formData);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 48 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <Link href="/admin/vendors" className="mg-iconbtn" style={{ width: 36, height: 36 }} aria-label="Back">
          <IconBack size={16} />
        </Link>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 26, margin: 0 }}>
          {vendor ? 'Edit vendor' : 'Add vendor'}
        </h1>
      </div>

      {error && (
        <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 12, padding: '12px 16px', fontSize: 14, color: '#dc2626' }}>{error}</div>
      )}

      <div className="mg-field">
        <label className="mg-field-label">Vendor name *</label>
        <input name="name" className="mg-input" defaultValue={vendor?.name} placeholder="Amber Light Studio" required />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div className="mg-field">
          <label className="mg-field-label">Category *</label>
          <select name="category" className="mg-input" defaultValue={vendor?.category} required>
            {VENDOR_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="mg-field">
          <label className="mg-field-label">City *</label>
          <input name="city" className="mg-input" defaultValue={vendor?.city} placeholder="Portland, OR" required />
        </div>
      </div>

      <div className="mg-field">
        <label className="mg-field-label">Specialty tags (comma-separated)</label>
        <input name="specialtyTags" className="mg-input" defaultValue={vendor?.specialtyTags.join(', ')} placeholder="Senior portraits, Outdoor" />
      </div>

      <div className="mg-field">
        <label className="mg-field-label">Bio</label>
        <textarea name="bio" className="mg-textarea" defaultValue={vendor?.bio} placeholder="Short description of the vendor…" rows={3} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div className="mg-field">
          <label className="mg-field-label">Email</label>
          <input name="email" type="email" className="mg-input" defaultValue={vendor?.email} placeholder="hello@studio.com" />
        </div>
        <div className="mg-field">
          <label className="mg-field-label">Phone</label>
          <input name="phone" className="mg-input" defaultValue={vendor?.phone} placeholder="(503) 555-0100" />
        </div>
      </div>

      <div className="mg-field">
        <label className="mg-field-label">Address</label>
        <input name="address" className="mg-input" defaultValue={vendor?.address} placeholder="123 Main St, Portland, OR" />
      </div>

      <div className="mg-field">
        <label className="mg-field-label">Years in business</label>
        <input name="yearsInBusiness" type="number" className="mg-input" defaultValue={vendor?.yearsInBusiness} placeholder="8" min={0} />
      </div>

      {/* Portfolio photos */}
      <div>
        <p className="mg-field-label" style={{ marginBottom: 10 }}>Portfolio photos</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
          {photos.map(p => (
            <div key={p.id} style={{ aspectRatio: '1', borderRadius: 10, overflow: 'hidden', position: 'relative', background: 'var(--champagne)' }}>
              <Image src={p.url} alt="" fill style={{ objectFit: 'cover' }} sizes="100px" />
              <button
                type="button"
                onClick={() => setPhotos(prev => prev.filter(ph => ph.id !== p.id))}
                style={{ position: 'absolute', top: 4, right: 4, width: 24, height: 24, borderRadius: '50%', background: 'rgba(0,0,0,0.55)', border: 0, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <IconTrash size={11} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            style={{ aspectRatio: '1', borderRadius: 10, border: '1.5px dashed var(--line-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: '#fff', color: 'var(--ink-mute)' }}
          >
            {uploading ? <span className="mg-spinner" style={{ borderTopColor: 'var(--terracotta)', borderColor: 'var(--line)', width: 16, height: 16 }} /> : <IconPlus size={20} />}
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic"
          multiple
          style={{ display: 'none' }}
          onChange={e => e.target.files && handlePhotoUpload(e.target.files)}
        />
        {/* Pass photo storage paths to form */}
        {photos.map((p, i) => (
          <input key={p.id} type="hidden" name={`photo_${i}`} value={p.storagePath} />
        ))}
      </div>

      <button type="submit" className="mg-btn mg-btn--primary mg-btn--block" disabled={isPending}>
        {isPending ? <span className="mg-spinner" /> : vendor ? 'Save changes' : 'Add vendor'}
      </button>
    </form>
  );
}
