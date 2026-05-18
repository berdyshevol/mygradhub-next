import Link from 'next/link';
import { Wordmark } from '@/components/ui/wordmark';
import { Confetti } from '@/components/ui/confetti';

export default function GradNotFound() {
  return (
    <main className="mg-page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100dvh', padding: 32, textAlign: 'center' }}>
      <div style={{ position: 'relative', width: '100%' }}>
        <Confetti seed={11} count={8} />
        <div style={{ position: 'relative' }}>
          <Wordmark size={22} />
          <h1 className="mg-display" style={{ fontSize: 36, margin: '32px 0 12px' }}>
            This page<br />doesn&apos;t <em>exist.</em>
          </h1>
          <p style={{ fontSize: 15, color: 'var(--ink-soft)', lineHeight: 1.5, margin: '0 0 32px' }}>
            The graduation page you&apos;re looking for may have been removed or the link may be wrong.
          </p>
          <Link href="/" className="mg-btn mg-btn--primary">Back to homepage</Link>
        </div>
      </div>
    </main>
  );
}
