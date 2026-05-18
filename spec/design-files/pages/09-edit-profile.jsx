// MyGradHub · 09 Edit Profile — edit graduation profile
// Route: /dashboard/edit  ·  Auth: yes

function EditProfile() {
  return (
    <div className="mg" style={{ height: '100%', overflowY: 'auto', position: 'relative', background: 'var(--paper)' }}>
      <div style={{ padding: `${STATUS_BAR_H + 6}px 18px 10px`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, background: 'var(--paper)', zIndex: 5 }}>
        <button className="mg-iconbtn"><Icon.back /></button>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 18 }}>Edit profile</div>
        <button className="mg-btn mg-btn--sm mg-btn--primary" style={{ height: 34, padding: '0 16px' }}>Save</button>
      </div>

      <div style={{ padding: '28px 20px 0' }}>
        <hr className="mg-ribbon mg-ribbon--short" />
        <div className="mg-eyebrow" style={{ marginTop: 10, marginBottom: 14 }}>About your graduate</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="mg-field">
            <label className="mg-field-label">Graduate's name</label>
            <input className="mg-input" defaultValue="Sophia Chen" />
          </div>
          <div className="mg-field">
            <label className="mg-field-label">School / institution</label>
            <input className="mg-input" defaultValue="Lincoln High School" />
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <div className="mg-field" style={{ flex: 1 }}>
              <label className="mg-field-label">Graduation year</label>
              <input className="mg-input" defaultValue="2026" />
            </div>
            <div className="mg-field" style={{ flex: 1.4 }}>
              <label className="mg-field-label">City</label>
              <input className="mg-input" defaultValue="Portland, OR" />
            </div>
          </div>
          <div className="mg-field">
            <label className="mg-field-label">What's next (optional)</label>
            <input className="mg-input" placeholder="OSU — Biology" defaultValue="OSU — Biology" />
          </div>
          <div className="mg-field">
            <label className="mg-field-label">A few words for the page (optional)</label>
            <textarea className="mg-input mg-textarea" defaultValue="From day one, you've kept us on our toes — curious, kind, a little stubborn, and the brightest part of every room."/>
          </div>
        </div>
      </div>

      <div style={{ padding: '28px 20px 0' }}>
        <hr className="mg-ribbon mg-ribbon--short" />
        <div className="mg-eyebrow" style={{ marginTop: 10, marginBottom: 12 }}>Page address</div>
        <div className="mg-card" style={{ padding: '14px 14px', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--ink-mute)' }}>mygradhub.com/</span>
          <input style={{ flex: 1, border: 0, outline: 0, background: 'transparent', fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--terracotta)', fontWeight: 500 }} defaultValue="sophia-chen" />
          <span style={{ color: 'var(--sage)' }}><Icon.check size={16} /></span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 8, lineHeight: 1.4 }}>
          This is the link your family will open. You can change it any time.
        </div>
      </div>

      <div style={{ padding: '28px 20px 0' }}>
        <hr className="mg-ribbon mg-ribbon--short" />
        <div className="mg-eyebrow" style={{ marginTop: 10, marginBottom: 12 }}>Who can see this page</div>
        <div className="mg-card" style={{ padding: 4, borderRadius: 18 }}>
          {[
            { l: 'Anyone with the link', d: 'Recommended for sharing with family', on: true },
            { l: 'Only people I invite', d: 'Page asks for a passcode', on: false },
          ].map((o, i) => (
            <div key={i} style={{ padding: '14px 14px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: i === 0 ? '1px solid var(--line)' : 'none' }}>
              <div style={{ width: 22, height: 22, borderRadius: 999, border: '1.5px solid ' + (o.on ? 'var(--terracotta)' : 'var(--line-strong)'), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {o.on && <div style={{ width: 11, height: 11, borderRadius: 999, background: 'var(--terracotta)' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{o.l}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 2 }}>{o.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '36px 20px 60px' }}>
        <button style={{ width: '100%', padding: '14px', background: 'transparent', border: '1px solid var(--line)', borderRadius: 14, color: 'var(--ink-mute)', fontSize: 13, display: 'inline-flex', justifyContent: 'center', gap: 8 }}>
          <Icon.trash size={14} /> Delete this page
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { EditProfile });
