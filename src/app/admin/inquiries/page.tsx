import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient, createServiceClient } from '@/infrastructure/supabase/server';
import { SupabaseInquiryRepository } from '@/infrastructure/repositories/supabase-inquiry-repository';
import { Wordmark } from '@/components/ui/wordmark';
import { AdminInquiryActions } from '@/components/features/admin-inquiry-actions';

export default async function AdminInquiriesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.email !== process.env.ADMIN_EMAIL) redirect('/');

  const service = await createServiceClient();
  const repo = new SupabaseInquiryRepository(service);
  const inquiries = await repo.list();
  const unreadCount = inquiries.filter(i => !i.read).length;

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
          <Link href="/admin/vendors" style={{ padding: '8px 14px', borderRadius: '10px 10px 0 0', fontSize: 13, color: 'rgba(247,241,232,0.7)', textDecoration: 'none' }}>
            Vendors
          </Link>
          <div style={{ padding: '8px 14px', borderRadius: '10px 10px 0 0', fontSize: 13, background: 'var(--paper)', color: 'var(--ink)', fontWeight: 500 }}>
            Inquiries {unreadCount > 0 && <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--terracotta)', marginLeft: 4 }}>{unreadCount} new</span>}
          </div>
        </div>
      </div>

      <div style={{ padding: '18px 20px 0' }}>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.05, margin: '0 0 4px' }}>
          All <em style={{ color: 'var(--terracotta)', fontStyle: 'italic' }}>inquiries</em>
        </h1>
        <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginBottom: 16 }}>
          {inquiries.length} total · {unreadCount} unread
        </div>

        {inquiries.length === 0 ? (
          <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--ink-mute)', fontSize: 14 }}>
            No inquiries yet.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {inquiries.map(inq => (
              <div key={inq.id} style={{ background: '#fff', borderRadius: 14, padding: '14px 16px', border: `1px solid ${inq.read ? 'var(--line)' : 'var(--terracotta-soft)'}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      {!inq.read && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--terracotta)', flexShrink: 0, display: 'inline-block' }} />}
                      <span style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--terracotta)' }}>{inq.vendorName}</span>
                    </div>
                    <div style={{ fontSize: 14.5, fontWeight: 500 }}>{inq.senderName}</div>
                    <a href={`mailto:${inq.senderEmail}`} style={{ fontSize: 12.5, color: 'var(--ink-mute)', display: 'block', marginTop: 2 }}>{inq.senderEmail}</a>
                    <p style={{ fontSize: 13, color: 'var(--ink-soft)', margin: '8px 0 0', lineHeight: 1.5 }}>
                      {inq.message.length > 120 ? inq.message.slice(0, 120) + '…' : inq.message}
                    </p>
                    <div style={{ fontSize: 11, color: 'var(--ink-mute)', marginTop: 6, fontFamily: 'var(--mono)' }}>
                      {new Date(inq.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>
                  <AdminInquiryActions inquiry={inq} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
