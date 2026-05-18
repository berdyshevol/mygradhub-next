import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { createClient, createServiceClient } from '@/infrastructure/supabase/server';
import { SupabaseVendorRepository } from '@/infrastructure/repositories/supabase-vendor-repository';
import { SupabaseInquiryRepository } from '@/infrastructure/repositories/supabase-inquiry-repository';
import { AdminVendorActions } from '@/components/features/admin-vendor-actions';
import { AdminVendorForm } from '@/components/features/admin-vendor-form';
import { IconPlus } from '@/components/ui/icons';
import { Wordmark } from '@/components/ui/wordmark';

export default async function AdminVendorsPage({
  searchParams,
}: {
  searchParams: Promise<{ action?: string; edit?: string }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.email !== process.env.ADMIN_EMAIL) redirect('/');

  const service = await createServiceClient();
  const vendorRepo = new SupabaseVendorRepository(service);
  const inquiryRepo = new SupabaseInquiryRepository(service);

  const [vendors, inquiries] = await Promise.all([
    vendorRepo.list(undefined, false),
    inquiryRepo.list(),
  ]);

  const unreadCount = inquiries.filter(i => !i.read).length;
  const params = await searchParams;

  const editVendor = params.edit ? vendors.find(v => v.id === params.edit) : null;
  const showForm = params.action === 'new' || !!editVendor;

  return (
    <main className="mg-page" style={{ overflowY: 'auto', paddingBottom: 60 }}>
      {/* Admin header */}
      <div className="mg-admin-header">
        <div style={{ padding: '52px 18px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.14em', background: 'var(--terracotta)', color: '#fff', padding: '3px 8px', borderRadius: 4 }}>ADMIN</span>
            <Wordmark size={17} />
          </div>
        </div>
        <div style={{ padding: '10px 18px 0', display: 'flex', gap: 4 }}>
          <div style={{ padding: '8px 14px', borderRadius: '10px 10px 0 0', fontSize: 13, background: 'var(--paper)', color: 'var(--ink)', fontWeight: 500 }}>
            Vendors <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--terracotta)', marginLeft: 4 }}>{vendors.length}</span>
          </div>
          <Link href="/admin/inquiries" style={{ padding: '8px 14px', borderRadius: '10px 10px 0 0', fontSize: 13, color: 'rgba(247,241,232,0.7)', textDecoration: 'none' }}>
            Inquiries {unreadCount > 0 && <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--terracotta-soft)', marginLeft: 4 }}>{unreadCount} new</span>}
          </Link>
        </div>
      </div>

      {showForm ? (
        <div style={{ padding: '24px 20px 0' }}>
          <AdminVendorForm vendor={editVendor ?? null} />
        </div>
      ) : (
        <>
          <div style={{ padding: '18px 20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <h1 style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.05, margin: 0 }}>
                All <em style={{ color: 'var(--terracotta)', fontStyle: 'italic' }}>vendors</em>
              </h1>
              <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 4 }}>
                {vendors.filter(v => v.visible).length} live · {vendors.filter(v => !v.visible).length} hidden
              </div>
            </div>
            <Link href="/admin/vendors?action=new" className="mg-btn mg-btn--primary mg-btn--sm">
              <IconPlus size={14} /> Add
            </Link>
          </div>

          <div style={{ padding: '14px 20px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {vendors.length === 0 ? (
              <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--ink-mute)', fontSize: 14 }}>
                No vendors yet. Add your first one.
              </div>
            ) : (
              vendors.map(v => (
                <div key={v.id} style={{ background: '#fff', borderRadius: 14, padding: 10, display: 'flex', gap: 12, alignItems: 'center', border: '1px solid var(--line)' }}>
                  <div style={{ width: 56, height: 56, borderRadius: 10, flexShrink: 0, overflow: 'hidden', position: 'relative', background: 'var(--champagne)' }}>
                    {v.photos[0] && <Image src={v.photos[0].publicUrl} alt="" fill style={{ objectFit: 'cover' }} sizes="56px" />}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 14.5, fontWeight: 500 }}>{v.name}</span>
                      {!v.visible && <span style={{ fontSize: 9.5, fontFamily: 'var(--mono)', letterSpacing: '0.08em', background: 'var(--champagne-soft)', color: 'var(--ink-mute)', padding: '2px 6px', borderRadius: 4 }}>HIDDEN</span>}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: 'var(--terracotta)', fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{v.category}</span>
                      <span>· {v.city.split(',')[0]}</span>
                      <span>· {v.photos.length} photos</span>
                    </div>
                  </div>
                  <AdminVendorActions vendor={v} />
                </div>
              ))
            )}
          </div>
        </>
      )}
    </main>
  );
}
