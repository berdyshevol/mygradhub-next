import Link from 'next/link';
import { Wordmark } from '@/components/ui/wordmark';

export default function NotFound() {
  return (
    <main className="mg-page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100dvh', padding: '0 24px', textAlign: 'center' }}>
      <Wordmark size={20} />
      <p style={{ fontFamily: 'var(--serif)', fontSize: 64, fontWeight: 400, margin: '24px 0 0', color: 'var(--terracotta)', lineHeight: 1 }}>404</p>
      <p style={{ fontSize: 18, fontFamily: 'var(--serif)', margin: '12px 0 8px' }}>Page not found</p>
      <p style={{ fontSize: 14, color: 'var(--ink-mute)', margin: '0 0 32px', lineHeight: 1.5 }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="mg-btn mg-btn--primary" style={{ minWidth: 160 }}>
        Go home
      </Link>
    </main>
  );
}
