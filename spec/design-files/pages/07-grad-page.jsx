// MyGradHub · 07 Grad Page — shareable public celebration page
// Route: /grad/[slug]  ·  Auth: none

function GradPage() {
  return (
    <div className="mg" style={{ height: '100%', overflowY: 'auto', position: 'relative', background: 'var(--paper)' }}>
      <div style={{ padding: `${STATUS_BAR_H + 4}px 18px 0`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--ink-mute)', letterSpacing: '0.06em' }}>
          mygradhub.com/<span style={{ color: 'var(--terracotta)' }}>sophia-chen</span>
        </div>
        <button className="mg-iconbtn" style={{ width: 36, height: 36 }}>
          <Icon.share size={15} />
        </button>
      </div>

      <div style={{ position: 'relative', padding: '36px 24px 8px', textAlign: 'center' }}>
        <Confetti seed={5} count={18} />
        <div style={{ position: 'relative' }}>
          <div className="mg-eyebrow" style={{ color: 'var(--terracotta)' }}>Class of 2026</div>
          <h1 className="mg-display" style={{ fontSize: 44, lineHeight: 1.0, margin: '12px 0 6px' }}>
            Sophia is<br/><em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>graduating.</em>
          </h1>
          <hr className="mg-ribbon mg-ribbon--med" style={{ margin: '14px auto 0' }} />
        </div>
      </div>

      <div style={{ padding: '20px 22px 0' }}>
        <Photo tone="terra" style={{ height: 360, borderRadius: 18 }} label={`SOPHIA · SENIOR PORTRAIT\n(family upload)`} />
      </div>

      <div style={{ padding: '24px 26px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 20px' }}>
          {[
            { l: 'SCHOOL', v: 'Lincoln High' },
            { l: 'YEAR', v: '2026' },
            { l: 'CITY', v: 'Portland, OR' },
            { l: 'NEXT', v: 'OSU — Biology' },
          ].map(f => (
            <div key={f.l}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, letterSpacing: '0.12em', color: 'var(--ink-mute)' }}>{f.l}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 19, marginTop: 4, color: 'var(--ink)' }}>{f.v}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '32px 26px 0' }}>
        <hr className="mg-ribbon mg-ribbon--short" />
        <p style={{ fontFamily: 'var(--serif)', fontSize: 18, lineHeight: 1.45, margin: '14px 0 0', color: 'var(--ink-soft)', fontStyle: 'italic' }}>
          From day one, you've kept us on our toes — curious, kind, a little stubborn,
          and the brightest part of every room. We're so proud of you, Soph. The
          world's lucky to have you. <span style={{ color: 'var(--terracotta)' }}>— Mom & Dad</span>
        </p>
      </div>

      <div style={{ padding: '36px 22px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
          <div>
            <hr className="mg-ribbon mg-ribbon--short" />
            <div className="mg-eyebrow" style={{ marginTop: 10 }}>Eighteen years, one gallery</div>
          </div>
          <span style={{ fontSize: 12, color: 'var(--ink-mute)' }}>32 photos</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
          <Photo tone="terra" style={{ aspectRatio: '0.75', borderRadius: 8 }} label="BABY" />
          <Photo tone="sage" style={{ aspectRatio: '0.75', borderRadius: 8 }} label="FIRST DAY" />
          <Photo tone="champagne" style={{ aspectRatio: '0.75', borderRadius: 8 }} label="MIDDLE SCHOOL" />
          <Photo tone="ink" style={{ aspectRatio: '0.75', borderRadius: 8 }} label="SOCCER" />
          <Photo tone="sage" style={{ aspectRatio: '0.75', borderRadius: 8 }} label="PROM" />
          <Photo tone="terra" style={{ aspectRatio: '0.75', borderRadius: 8 }} label="CAP &amp; GOWN" />
        </div>
      </div>

      <div style={{ padding: '40px 22px 50px', textAlign: 'center' }}>
        <hr className="mg-ribbon mg-ribbon--short" style={{ margin: '0 auto 14px' }} />
        <div style={{ fontFamily: 'var(--serif)', fontSize: 18, fontStyle: 'italic', color: 'var(--ink-soft)' }}>
          With love, from the Chen family
        </div>
        <div style={{ marginTop: 22, fontSize: 11, color: 'var(--ink-mute)', fontFamily: 'var(--mono)', letterSpacing: '0.1em' }}>
          MADE WITH <span style={{ color: 'var(--terracotta)' }}>MYGRADHUB</span> · MAKE YOUR OWN
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { GradPage });
