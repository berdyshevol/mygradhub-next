// MyGradHub · 06 Vendor Profile — full profile + inquiry form
// Route: /vendors/[id]  ·  Auth: none

function VendorProfile() {
  const [inquiry, setInquiry] = React.useState(false);
  const [saved, setSaved] = React.useState(false);

  return (
    <div className="mg" style={{ height: '100%', overflowY: 'auto', position: 'relative', paddingBottom: 100 }}>
      <Photo tone="terra" style={{ height: 320, position: 'relative', alignItems: 'flex-end' }}>
        <div style={{ position: 'absolute', top: STATUS_BAR_H, left: 0, right: 0, padding: '0 16px', display: 'flex', justifyContent: 'space-between' }}>
          <button className="mg-iconbtn" style={{ background: 'rgba(255,255,255,0.95)' }}><Icon.back /></button>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="mg-iconbtn" style={{ background: 'rgba(255,255,255,0.95)' }}><Icon.share /></button>
            <button className="mg-iconbtn" style={{ background: 'rgba(255,255,255,0.95)', color: saved ? 'var(--terracotta)' : 'var(--ink)' }} onClick={() => setSaved(!saved)}>
              <Icon.bookmark fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 16, left: 16, color: 'var(--terracotta-deep)', fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.06em' }}>
          PORTFOLIO · COVER
        </div>
      </Photo>

      <div style={{ padding: '0 18px', marginTop: -32 }}>
        <div className="mg-card" style={{ padding: '20px 20px 18px', position: 'relative' }}>
          <div className="mg-eyebrow" style={{ color: 'var(--terracotta)' }}>Photographer</div>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 30, lineHeight: 1.05, margin: '6px 0 10px' }}>
            Amber Light <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>Studio</em>
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, color: 'var(--ink-soft)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon.pin size={13} /> Portland, OR</span>
            <span style={{ color: 'var(--line-strong)' }}>·</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>11 years</span>
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
            {['Senior portraits', 'Outdoor', 'Natural light', 'Same-week turnaround'].map(t => (
              <span key={t} style={{ fontSize: 11, padding: '4px 10px', borderRadius: 999, background: 'var(--champagne-soft)', color: 'var(--ink-soft)' }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: '24px 22px 0' }}>
        <hr className="mg-ribbon mg-ribbon--short" />
        <div className="mg-eyebrow" style={{ marginTop: 10 }}>About</div>
        <p style={{ fontSize: 14.5, lineHeight: 1.55, color: 'var(--ink-soft)', margin: '8px 0 0' }}>
          Hi! I'm Amber. I've been photographing graduating seniors in the Portland metro area for
          eleven years. My style is warm, candid, and unhurried — the kind of photos you'll still
          love in twenty years.
        </p>
      </div>

      <div style={{ padding: '28px 22px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
          <div>
            <hr className="mg-ribbon mg-ribbon--short" />
            <div className="mg-eyebrow" style={{ marginTop: 10 }}>Recent work · 24 photos</div>
          </div>
          <span style={{ fontSize: 12, color: 'var(--terracotta)' }}>See all</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
          {['terra', 'sage', 'champagne', 'ink', 'terra', 'champagne'].map((t, i) => (
            <Photo key={i} tone={t} style={{
              aspectRatio: '1', borderRadius: 8,
              gridRow: i === 0 ? 'span 2' : undefined,
              gridColumn: i === 0 ? 'span 2' : undefined,
            }} />
          ))}
        </div>
      </div>

      <div style={{ padding: '28px 22px 0' }}>
        <hr className="mg-ribbon mg-ribbon--short" />
        <div className="mg-eyebrow" style={{ marginTop: 10, marginBottom: 12 }}>Get in touch</div>
        <div className="mg-card" style={{ padding: 4, borderRadius: 16 }}>
          {[
            { i: <Icon.mail />, l: 'Email', v: 'hello@amberlightstudio.com' },
            { i: <Icon.phone />, l: 'Phone', v: '(503) 555-0142' },
            { i: <Icon.pin />, l: 'Studio', v: '1428 SE Division St, Portland' },
          ].map((r, i, arr) => (
            <div key={i} style={{ padding: '14px 14px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: i < arr.length - 1 ? '1px solid var(--line)' : 'none' }}>
              <div style={{ color: 'var(--terracotta)' }}>{r.i}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: 'var(--ink-mute)', fontFamily: 'var(--mono)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{r.l}</div>
                <div style={{ fontSize: 14, color: 'var(--ink)', marginTop: 2 }}>{r.v}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '28px 22px 0' }} id="inquire">
        <hr className="mg-ribbon mg-ribbon--short" />
        <div className="mg-eyebrow" style={{ marginTop: 10 }}>Send a note</div>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: 24, lineHeight: 1.1, margin: '6px 0 14px' }}>
          Tell Amber about <em style={{ color: 'var(--terracotta)' }}>your day.</em>
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input className="mg-input" placeholder="Your name" />
          <input className="mg-input" placeholder="Email" type="email" />
          <textarea className="mg-input mg-textarea" placeholder="When's the graduation? Any photos in mind? Tell us a little about your graduate…" />
          <button className="mg-btn mg-btn--primary mg-btn--block" onClick={() => setInquiry(true)}>
            {inquiry ? <><Icon.check /> Note sent</> : <>Send note <Icon.arrow /></>}
          </button>
          <div style={{ fontSize: 12, color: 'var(--ink-mute)', textAlign: 'center', marginTop: 2 }}>
            Free to send · No login needed · Amber usually replies within a day
          </div>
        </div>
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
}

Object.assign(window, { VendorProfile });
