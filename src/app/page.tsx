import Link from 'next/link';
import { Wordmark } from '@/components/ui/wordmark';
import { Confetti } from '@/components/ui/confetti';
import { IconArrow, IconPin } from '@/components/ui/icons';

const vendorPreview = [
  { cat: 'Photographer', name: 'Amber Light Studio', tone: '#E8C9BC' },
  { cat: 'Florist', name: 'Magnolia & Vine', tone: '#D6DAC4' },
  { cat: 'Catering', name: 'Honey Table', tone: '#EFE2CC' },
  { cat: 'Venue', name: 'Old Mill Hall', tone: '#3A2B22' },
];

export default function HomePage() {
  return (
    <main className="mg-page" style={{ overflowY: 'auto' }}>
      {/* Top bar */}
      <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Wordmark />
        <Link href="/login" className="mg-btn mg-btn--ghost mg-btn--sm" style={{ height: 34 }}>Log in</Link>
      </div>

      {/* Hero */}
      <div style={{ padding: '24px 20px 12px', position: 'relative' }}>
        <Confetti seed={3} count={11} />
        <p className="mg-eyebrow" style={{ position: 'relative', zIndex: 1 }}>For families · Class of 2026</p>
        <h1 className="mg-display" style={{ fontSize: 44, margin: '14px 0 16px', position: 'relative', zIndex: 1 }}>
          Celebrate the<br /><em>grad</em> in your life.
        </h1>
        <p style={{ fontSize: 15.5, lineHeight: 1.5, color: 'var(--ink-soft)', margin: '0 0 20px', maxWidth: 320, position: 'relative', zIndex: 1 }}>
          One warm little corner of the internet for your graduate&apos;s photos, memories, and everything you need to plan the party.
        </p>
        <div style={{ display: 'flex', gap: 10, position: 'relative', zIndex: 1, flexWrap: 'wrap' }}>
          <Link href="/signup" className="mg-btn mg-btn--primary">
            Create your page <IconArrow size={16} />
          </Link>
          <Link href="/vendors" className="mg-btn mg-btn--ghost">Browse vendors</Link>
        </div>
      </div>

      {/* Hero image placeholder */}
      <div style={{ padding: '20px 20px 0' }}>
        <div className="mg-photo mg-photo--terra" style={{ height: 240, borderRadius: 22, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 14, left: 14 }}>
            <span style={{ background: 'rgba(255,255,255,0.9)', color: 'var(--terracotta-deep)', padding: '6px 12px', borderRadius: 999, fontSize: 11, fontFamily: 'var(--mono)', letterSpacing: '0.06em' }}>GRADUATE · PORTRAIT</span>
          </div>
          <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16 }}>
            <div style={{ background: 'rgba(31,22,17,0.78)', backdropFilter: 'blur(8px)', color: 'var(--paper)', borderRadius: 16, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 18, lineHeight: 1.2 }}>Sophia · Class of 2026</div>
                <div style={{ fontSize: 12, opacity: 0.75, marginTop: 2 }}>mygradhub.com/sophia-chen</div>
              </div>
              <IconArrow size={18} />
            </div>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div style={{ padding: '36px 20px 12px' }}>
        <hr className="mg-ribbon mg-ribbon--med" />
        <p className="mg-eyebrow" style={{ marginTop: 12 }}>How it works</p>
        <h2 className="mg-display" style={{ fontSize: 28, margin: '8px 0 18px' }}>
          Three small steps, a <em>big</em> day.
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { n: '01', t: 'Make a page', d: "Add your graduate's name, school, and a few details." },
            { n: '02', t: 'Drop in photos', d: 'Senior portraits, baby pics, the whole story.' },
            { n: '03', t: 'Share the link', d: 'One sweet URL the whole family can open.' },
          ].map(s => (
            <div key={s.n} className="mg-card" style={{ padding: '16px 16px 18px', display: 'flex', gap: 14 }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 24, color: 'var(--terracotta)', fontStyle: 'italic', minWidth: 32 }}>{s.n}</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 4 }}>{s.t}</div>
                <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', lineHeight: 1.45 }}>{s.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vendor strip */}
      <div style={{ padding: '36px 0 12px' }}>
        <div style={{ padding: '0 20px' }}>
          <hr className="mg-ribbon mg-ribbon--med" />
          <p className="mg-eyebrow" style={{ marginTop: 12 }}>For the celebration</p>
          <h2 className="mg-display" style={{ fontSize: 28, margin: '8px 0 18px' }}>
            Local vendors,<br /><em>hand-picked.</em>
          </h2>
        </div>
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '4px 20px 8px', scrollbarWidth: 'none' }}>
          {vendorPreview.map((v, i) => (
            <Link href="/vendors" key={i} className="mg-card" style={{ minWidth: 168, padding: 10, borderRadius: 18, textDecoration: 'none' }}>
              <div className="mg-photo" style={{ height: 110, borderRadius: 12, marginBottom: 10, background: v.tone }}>
                <span style={{ fontSize: 10, fontFamily: 'var(--mono)', letterSpacing: '0.04em', textAlign: 'center' }}>{v.cat.toUpperCase()}</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--terracotta)', fontFamily: 'var(--mono)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{v.cat}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 17, marginTop: 4, lineHeight: 1.15 }}>{v.name}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                <IconPin size={11} /> Portland, OR
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Testimonial */}
      <div style={{ padding: '32px 20px' }}>
        <div style={{ background: 'var(--ink)', color: 'var(--paper)', borderRadius: 22, padding: '28px 22px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -10, right: 14, fontFamily: 'var(--serif)', fontSize: 120, color: 'var(--terracotta)', lineHeight: 1, opacity: 0.9 }}>&ldquo;</div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.3, fontStyle: 'italic', position: 'relative' }}>
            Grandma in Florida cried when she opened the link. Worth every minute.
          </div>
          <div style={{ marginTop: 16, fontSize: 12, fontFamily: 'var(--mono)', letterSpacing: '0.06em', opacity: 0.6 }}>
            — DIANA M. · MOTHER OF CLASS OF 2025
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{ padding: '20px 20px 60px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 26, lineHeight: 1.15, margin: '0 0 14px' }}>Ready when you are.</div>
        <Link href="/signup" className="mg-btn mg-btn--primary mg-btn--block">Create your page</Link>
        <div style={{ marginTop: 18, fontSize: 12, color: 'var(--ink-mute)', fontFamily: 'var(--mono)', letterSpacing: '0.08em' }}>
          MYGRADHUB · MADE WITH CARE
        </div>
      </div>
    </main>
  );
}
