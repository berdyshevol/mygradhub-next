// MyGradHub · 10 Photo Upload — manage gallery
// Route: /dashboard/photos  ·  Auth: yes

function PhotoUpload() {
  const [tab, setTab] = React.useState('upload');
  return (
    <div className="mg" style={{ height: '100%', overflowY: 'auto', position: 'relative', paddingBottom: 100 }}>
      <div style={{ padding: `${STATUS_BAR_H + 6}px 18px 10px`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, background: 'var(--paper)', zIndex: 5 }}>
        <button className="mg-iconbtn"><Icon.back /></button>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 18 }}>Photos</div>
        <button className="mg-btn mg-btn--sm mg-btn--primary" style={{ height: 34, padding: '0 16px' }}>Done</button>
      </div>

      {/* tab toggle */}
      <div style={{ padding: '6px 20px 0' }}>
        <div style={{ display: 'flex', background: '#fff', border: '1px solid var(--line)', borderRadius: 12, padding: 4 }}>
          {[
            { k: 'upload', l: 'Add new' },
            { k: 'manage', l: 'Manage · 32' },
          ].map(t => (
            <div key={t.k} onClick={() => setTab(t.k)} style={{
              flex: 1, textAlign: 'center', padding: '8px 0', borderRadius: 8,
              fontSize: 13.5, fontWeight: 500, cursor: 'pointer',
              background: tab === t.k ? 'var(--ink)' : 'transparent',
              color: tab === t.k ? 'var(--paper)' : 'var(--ink-soft)',
            }}>{t.l}</div>
          ))}
        </div>
      </div>

      {tab === 'upload' && (
        <>
          {/* Drop zone */}
          <div style={{ padding: '18px 20px 0' }}>
            <div style={{ border: '1.5px dashed var(--terracotta)', borderRadius: 18, padding: '36px 18px', textAlign: 'center', background: 'rgba(184,70,42,0.05)' }}>
              <div style={{ width: 64, height: 64, borderRadius: 999, margin: '0 auto 14px', background: 'var(--terracotta)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 16V4M6 10l6-6 6 6"/>
                  <path d="M4 20h16"/>
                </svg>
              </div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.15 }}>
                Drop photos here
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-mute)', marginTop: 6 }}>
                or <span style={{ color: 'var(--terracotta)', fontWeight: 500 }}>browse from your phone</span>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 18, justifyContent: 'center' }}>
                <button className="mg-btn mg-btn--ghost mg-btn--sm" style={{ height: 34 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5V3M17 5V3M3 10h18"/>
                  </svg>
                  Camera roll
                </button>
                <button className="mg-btn mg-btn--ghost mg-btn--sm" style={{ height: 34 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>
                  </svg>
                  Take photo
                </button>
              </div>
              <div style={{ fontSize: 10.5, color: 'var(--ink-mute)', marginTop: 16, fontFamily: 'var(--mono)', letterSpacing: '0.08em' }}>
                JPG · PNG · HEIC · WEBP · UP TO 10MB EACH
              </div>
            </div>
          </div>

          {/* Active upload queue */}
          <div style={{ padding: '24px 20px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
              <div>
                <hr className="mg-ribbon mg-ribbon--short" />
                <div className="mg-eyebrow" style={{ marginTop: 10 }}>Uploading · 3 of 5</div>
              </div>
              <span style={{ fontSize: 12, color: 'var(--terracotta)' }}>Pause all</span>
            </div>

            <div className="mg-card" style={{ padding: '6px 14px', borderRadius: 14 }}>
              {[
                { tone: 'terra', name: 'IMG_2845.heic', pct: 100, done: true },
                { tone: 'sage', name: 'IMG_2891.heic', pct: 72, done: false },
                { tone: 'champagne', name: 'graduation_day_01.jpg', pct: 34, done: false },
                { tone: 'ink', name: 'IMG_3001.heic', pct: 0, queued: true },
                { tone: 'terra', name: 'soccer_team.jpg', pct: 0, queued: true },
              ].map((f, i, arr) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0',
                  borderBottom: i < arr.length - 1 ? '1px solid var(--line)' : 'none',
                }}>
                  <Photo tone={f.tone} style={{ width: 44, height: 44, borderRadius: 8, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</div>
                    <div style={{ marginTop: 5, height: 4, background: 'var(--line)', borderRadius: 999, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: f.pct + '%', background: f.done ? 'var(--sage)' : 'var(--terracotta)', transition: 'width 0.3s' }} />
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--ink-mute)', marginTop: 3, fontFamily: 'var(--mono)' }}>
                      {f.done ? 'Done' : f.queued ? 'Waiting…' : `${f.pct}%`}
                    </div>
                  </div>
                  <div style={{ color: f.done ? 'var(--sage)' : 'var(--ink-mute)', flexShrink: 0, cursor: 'pointer' }}>
                    {f.done ? <Icon.check size={16} /> : <Icon.close size={14} />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {tab === 'manage' && (
        <div style={{ padding: '18px 20px 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
            <div style={{ fontSize: 13, color: 'var(--ink-mute)' }}>
              <span style={{ color: 'var(--ink)', fontWeight: 500 }}>32</span> photos in your gallery
            </div>
            <span style={{ fontSize: 12, color: 'var(--terracotta)' }}>Select</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
            {Array.from({ length: 12 }).map((_, i) => {
              const tones = ['terra', 'sage', 'champagne', 'ink'];
              return (
                <div key={i} style={{ position: 'relative' }}>
                  <Photo tone={tones[i % 4]} style={{ aspectRatio: '1', borderRadius: 8 }} />
                  <div style={{
                    position: 'absolute', top: 4, right: 4,
                    width: 24, height: 24, borderRadius: 999,
                    background: 'rgba(31,22,17,0.65)', color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, cursor: 'pointer',
                  }}>
                    <Icon.trash size={12} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { PhotoUpload });
