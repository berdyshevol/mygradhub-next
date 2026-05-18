import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { createServiceClient, createClient } from '@/infrastructure/supabase/server';
import { SupabaseVendorRepository } from '@/infrastructure/repositories/supabase-vendor-repository';
import { SupabaseBookmarkRepository } from '@/infrastructure/repositories/supabase-bookmark-repository';
import { IconBack, IconPin, IconMail, IconPhone } from '@/components/ui/icons';
import { VendorBookmarkButton } from '@/components/features/vendor-bookmark-button';
import { InquiryForm } from '@/components/features/inquiry-form';
import { VendorPortfolio } from '@/components/features/vendor-portfolio';

export default async function VendorProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = await createServiceClient();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const repo = new SupabaseVendorRepository(service);
  const vendor = await repo.findById(id);

  if (!vendor || !vendor.visible) notFound();

  let isSaved = false;
  if (user) {
    const bookmarks = new SupabaseBookmarkRepository(supabase);
    const bm = await bookmarks.findByUserAndVendor(user.id, id);
    isSaved = !!bm;
  }

  return (
    <main className="mg-page" style={{ overflowY: 'auto', paddingBottom: 60 }}>
      {/* Top bar */}
      <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/vendors" className="mg-iconbtn" aria-label="Back"><IconBack /></Link>
        <VendorBookmarkButton vendorId={id} initialSaved={isSaved} isLoggedIn={!!user} />
      </div>

      {/* Cover photo */}
      {vendor.photos.length > 0 && (
        <div style={{ padding: '0 20px' }}>
          <div style={{ height: 260, borderRadius: 18, overflow: 'hidden', position: 'relative', background: 'var(--champagne)' }}>
            <Image src={vendor.photos[0].publicUrl} alt={vendor.name} fill style={{ objectFit: 'cover' }} priority />
          </div>
        </div>
      )}

      {/* Info */}
      <div style={{ padding: '24px 22px 0' }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--terracotta)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{vendor.category}</div>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 34, lineHeight: 1.05, margin: '8px 0 8px' }}>{vendor.name}</h1>
        <div style={{ fontSize: 13, color: 'var(--ink-mute)', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 12 }}>
          <IconPin size={13} /> {vendor.city}
          {vendor.yearsInBusiness && <span style={{ marginLeft: 8 }}>· {vendor.yearsInBusiness} years in business</span>}
        </div>

        {vendor.specialtyTags.length > 0 && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
            {vendor.specialtyTags.map(t => (
              <span key={t} className="mg-chip mg-chip--sage">{t}</span>
            ))}
          </div>
        )}

        {vendor.bio && (
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--ink-soft)', margin: 0 }}>{vendor.bio}</p>
        )}
      </div>

      {/* Contact */}
      {(vendor.email || vendor.phone || vendor.address) && (
        <div style={{ padding: '24px 22px 0' }}>
          <hr className="mg-ribbon mg-ribbon--short" />
          <p className="mg-eyebrow" style={{ marginTop: 10, marginBottom: 12 }}>Contact</p>
          <div className="mg-card" style={{ padding: 4, borderRadius: 16 }}>
            {vendor.email && (
              <a href={`mailto:${vendor.email}`} style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: vendor.phone || vendor.address ? '1px solid var(--line)' : 'none', color: 'inherit', textDecoration: 'none' }}>
                <IconMail size={15} />
                <span style={{ fontSize: 14 }}>{vendor.email}</span>
              </a>
            )}
            {vendor.phone && (
              <a href={`tel:${vendor.phone}`} style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: vendor.address ? '1px solid var(--line)' : 'none', color: 'inherit', textDecoration: 'none' }}>
                <IconPhone size={15} />
                <span style={{ fontSize: 14 }}>{vendor.phone}</span>
              </a>
            )}
            {vendor.address && (
              <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <IconPin size={15} />
                <span style={{ fontSize: 14 }}>{vendor.address}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Portfolio */}
      {vendor.photos.length > 0 && (
        <div style={{ padding: '24px 22px 0' }}>
          <hr className="mg-ribbon mg-ribbon--short" />
          <p className="mg-eyebrow" style={{ marginTop: 10, marginBottom: 12 }}>Portfolio</p>
          <VendorPortfolio photos={vendor.photos} />
        </div>
      )}

      {/* Inquiry form */}
      <div style={{ padding: '32px 22px 0' }}>
        <hr className="mg-ribbon mg-ribbon--short" />
        <p className="mg-eyebrow" style={{ marginTop: 10, marginBottom: 4 }}>Get in touch</p>
        <p style={{ fontSize: 14.5, color: 'var(--ink-soft)', margin: '0 0 20px', lineHeight: 1.5 }}>
          Tell {vendor.name.split(' ')[0]} about your graduation celebration.
        </p>
        <InquiryForm vendorId={id} vendorName={vendor.name} />
      </div>
    </main>
  );
}
