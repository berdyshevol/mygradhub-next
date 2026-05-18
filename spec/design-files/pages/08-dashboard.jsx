// MyGradHub · 08 Dashboard — authenticated family home
// Route: /dashboard  ·  Auth: yes

function Dashboard() {
  const [copied, setCopied] = React.useState(false);
  return (
    <div className="mg" style={{ height: '100%', overflowY: 'auto', position: 'relative', paddingBottom: 100 }}>
      <div style={{ padding: `${STATUS_BAR_H + 6}px 20px 8px`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Wordmark />
        <button className="mg-iconbtn" style={{ width: 36, height: 36 }} aria-label="settings">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33h0a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51h0a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v0a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z"/>
          </svg>
        </button>
      </div>

      {/* Hero card */}
      <div style={{ padding: '8px 18px 0' }}>
        <div style={{ borderRadius: 22, padding: 18, background: 'var(--ink)', color: 'var(--paper)', position: 'relative', overflow: 'hidden' }}>
          <Confetti seed={2} count={10} />
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', position: 'relative' }}>
            <Photo tone="terra" style={{ width: 96, height: 120, borderRadius: 14, flexShrink: 0 }} label="PORTRAIT" />
            <div style={{ flex: 1, paddingBottom: 4 }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--terracotta-soft)', letterSpacing: '0.1em' }}>CLASS OF 2026</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.05, margin: '6px 0 6px' }}>
                Sophia <em style={{ color: 'var(--terracotta-soft)', fontStyle: 'italic' }}>Chen</em>
              </div>
              <div style={{ fontSize: 12.5, color: 'rgba(247,241,232,0.65)', lineHeight: 1.4 }}>
                Lincoln High · Portland, OR
              </div>
            </div>
          </div>

          <div style={{ marginTop: 18, background: 'rgba(247,241,232,0.10)', border: '1px solid rgba(247,241,232,0.18)', borderRadius: 12, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, position: 'relative' }}>
            <Icon.share size={15} />
            <div style={{ flex: 1, fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--paper)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              mygradhub.com/sophia-chen
            </div>
            <button onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }}
              style={{ background: 'var(--terracotta)', color: '#fff', border: 0, borderRadius: 8, padding: '7px 12px', fontSize: 12, fontWeight: 500, fontFamily: 'var(--sans)', cursor: 'pointer' }}>
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          </div>
        </div>
      </div>

      <div style={{ padding: '14px 18px 0', display: 'flex', gap: 10 }}>
        <button className="mg-btn mg-btn--ghost" style={{ flex: 1, height: 44 }}><Icon.edit size={14} /> Edit</button>
        <button className="mg-btn mg-btn--primary" style={{ flex: 1, height: 44 }}><Icon.plus size={14} /> Add photos</button>
      </div>

      <div style={{ padding: '28px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
          <div>
            <hr className="mg-ribbon mg-ribbon--short" />
            <div className="mg-eyebrow" style={{ marginTop: 10 }}>Your gallery · 32 photos</div>
          </div>
          <span style={{ fontSize: 12, color: 'var(--terracotta)' }}>Manage</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
          <Photo tone="terra" style={{ aspectRatio: '1', borderRadius: 8 }} />
          <Photo tone="sage" style={{ aspectRatio: '1', borderRadius: 8 }} />
          <Photo tone="champagne" style={{ aspectRatio: '1', borderRadius: 8 }} />
          <Photo tone="ink" style={{ aspectRatio: '1', borderRadius: 8 }} />
          <Photo tone="champagne" style={{ aspectRatio: '1', borderRadius: 8 }} />
          <Photo tone="terra" style={{ aspectRatio: '1', borderRadius: 8 }} />
          <Photo tone="sage" style={{ aspectRatio: '1', borderRadius: 8 }} />
          <div style={{ aspectRatio: '1', borderRadius: 8, border: '1.5px dashed var(--line-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-mute)' }}>
            <Icon.plus size={22} />
          </div>
        </div>
      </div>

      <div style={{ padding: '32px 20px 0' }}>
        <hr className="mg-ribbon mg-ribbon--short" />
        <div className="mg-eyebrow" style={{ marginTop: 10, marginBottom: 12 }}>Quick links</div>
        <div className="mg-card" style={{ padding: 4, borderRadius: 18 }}>
          {[
            { icon: <Icon.search size={14} />, l: 'Browse vendors', d: 'Find photographers, florists, venues' },
            { icon: <Icon.bookmark size={14} />, l: 'Your saved vendors', d: '5 vendors on your shortlist' },
            { icon: <Icon.share size={14} />, l: 'Share your page', d: 'Send the link to extended family' },
          ].map((r, i, arr) => (
            <div key={i} style={{ padding: '14px 14px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: i < arr.length - 1 ? '1px solid var(--line)' : 'none' }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--champagne-soft)', color: 'var(--terracotta)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {r.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{r.l}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 2 }}>{r.d}</div>
              </div>
              <Icon.arrow size={13} />
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: 40 }} />
      <TabBar active="home" />
    </div>
  );
}

Object.assign(window, { Dashboard });
