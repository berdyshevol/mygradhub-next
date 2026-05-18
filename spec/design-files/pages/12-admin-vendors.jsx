// MyGradHub · 12 Admin — Vendors
// Route: /admin/vendors  ·  Auth: admin only
// Mobile-usable per spec — James may manage from his phone

function AdminVendors() {
  const [tab, setTab] = React.useState('All');
  const tabs = ['All', 'Photographer', 'Florist', 'Catering', 'Venue', 'Cake', 'Music'];
  const vendors = [
    { id: 1, name: 'Amber Light Studio', cat: 'Photographer', city: 'Portland, OR', tone: 'terra', live: true, photos: 24 },
    { id: 2, name: 'Wren & Field', cat: 'Photographer', city: 'Portland, OR', tone: 'sage', live: true, photos: 18 },
    { id: 3, name: 'Magnolia & Vine', cat: 'Florist', city: 'Portland, OR', tone: 'sage', live: true, photos: 12 },
    { id: 4, name: 'Honey Table', cat: 'Catering', city: 'Portland, OR', tone: 'champagne', live: true, photos: 8 },
    { id: 5, name: 'Old Mill Hall', cat: 'Venue', city: 'Beaverton, OR', tone: 'ink', live: false, photos: 0 },
    { id: 6, name: 'June Bloom Co.', cat: 'Photographer', city: 'Beaverton, OR', tone: 'champagne', live: true, photos: 15 },
  ];
  const visible = tab === 'All' ? vendors : vendors.filter(v => v.cat === tab);

  return (
    <div className="mg" style={{ height: '100%', overflowY: 'auto', position: 'relative', paddingBottom: 90 }}>
      {/* Admin header — visually distinct (ink bar) */}
      <div style={{ paddingTop: STATUS_BAR_H + 4, background: 'var(--ink)', color: 'var(--paper)' }}>
        <div style={{ padding: '10px 18px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.14em',
              background: 'var(--terracotta)', color: '#fff',
              padding: '3px 8px', borderRadius: 4,
            }}>ADMIN</div>
            <Wordmark size={17} />
          </div>
          <button style={{
            width: 36, height: 36, borderRadius: 999, background: 'rgba(247,241,232,0.15)',
            border: '1px solid rgba(247,241,232,0.2)', color: 'var(--paper)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon.user size={16} />
          </button>
        </div>

        {/* Admin sub-nav */}
        <div style={{ padding: '0 18px 0', display: 'flex', gap: 6 }}>
          <div style={{
            padding: '8px 14px', borderRadius: '10px 10px 0 0', fontSize: 13,
            background: 'var(--paper)', color: 'var(--ink)', fontWeight: 500,
          }}>Vendors <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--terracotta)', marginLeft: 4 }}>236</span></div>
          <div style={{
            padding: '8px 14px', borderRadius: '10px 10px 0 0', fontSize: 13,
            color: 'rgba(247,241,232,0.7)',
          }}>Inquiries <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--terracotta-soft)', marginLeft: 4 }}>14 new</span></div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '18px 20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.05, margin: 0 }}>
            All <em style={{ color: 'var(--terracotta)', fontStyle: 'italic' }}>vendors</em>
          </h1>
          <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 4 }}>
            228 live · 8 hidden · last added May 10
          </div>
        </div>
        <button className="mg-btn mg-btn--primary mg-btn--sm" style={{ height: 38 }}>
          <Icon.plus size={14} /> Add
        </button>
      </div>

      {/* Search */}
      <div style={{ padding: '14px 20px 0' }}>
        <div style={{ height: 44, borderRadius: 12, background: '#fff', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10 }}>
          <Icon.search size={16} />
          <input style={{ border: 0, outline: 0, background: 'transparent', flex: 1, fontSize: 14, fontFamily: 'var(--sans)' }} placeholder="Search by name, email, city…" />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', padding: '14px 20px 4px', scrollbarWidth: 'none' }}>
        {tabs.map(t => (
          <div key={t} onClick={() => setTab(t)} className={`mg-chip ${tab === t ? 'mg-chip--active' : ''}`} style={{ height: 30, fontSize: 12 }}>
            {t}
          </div>
        ))}
      </div>

      {/* Vendor rows */}
      <div style={{ padding: '14px 20px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {visible.map(v => (
          <div key={v.id} style={{
            background: '#fff', borderRadius: 14, padding: 10,
            display: 'flex', gap: 12, alignItems: 'center',
            border: '1px solid var(--line)',
          }}>
            <Photo tone={v.tone} style={{ width: 56, height: 56, borderRadius: 10, flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--ink)' }}>{v.name}</span>
                {!v.live && (
                  <span style={{ fontSize: 9.5, fontFamily: 'var(--mono)', letterSpacing: '0.08em', background: 'var(--champagne-soft)', color: 'var(--ink-mute)', padding: '2px 6px', borderRadius: 4 }}>HIDDEN</span>
                )}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: 'var(--terracotta)', fontFamily: 'var(--mono)', letterSpacing: '0.06em', textTransform: 'uppercase', fontSize: 10 }}>{v.cat}</span>
                <span>· {v.city.split(',')[0]} ·</span>
                <span>{v.photos} photos</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
              <button style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--paper)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)' }}>
                <Icon.edit size={14} />
              </button>
              <button style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--paper)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-mute)' }}>
                <Icon.trash size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
}

Object.assign(window, { AdminVendors });
