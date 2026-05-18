// MyGradHub · 05 Vendor Directory — browse local vendors
// Route: /vendors  ·  Auth: none

function VendorDirectory() {
  const [cat, setCat] = React.useState('Photographer');
  const [city] = React.useState('Portland, OR');
  const [saved, setSaved] = React.useState({ 1: true, 3: true });

  const categories = ['All', 'Photographer', 'Florist', 'Catering', 'Venue', 'Cake', 'Music'];
  const vendors = [
    { id: 1, name: 'Amber Light Studio', cat: 'Photographer', city: 'Portland, OR', tone: 'terra', tags: ['Senior portraits', 'Outdoor'] },
    { id: 2, name: 'Wren & Field', cat: 'Photographer', city: 'Portland, OR', tone: 'sage', tags: ['Editorial', 'Black & white'] },
    { id: 3, name: 'June Bloom Co.', cat: 'Photographer', city: 'Beaverton, OR', tone: 'champagne', tags: ['Film', 'Bright'] },
    { id: 4, name: 'Hayfield Pictures', cat: 'Photographer', city: 'Portland, OR', tone: 'ink', tags: ['Studio'] },
  ];

  return (
    <div className="mg" style={{ height: '100%', overflowY: 'auto', position: 'relative', paddingBottom: 100 }}>
      <div style={{ padding: `${STATUS_BAR_H + 6}px 20px 8px`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div className="mg-eyebrow">Vendor directory</div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 26, lineHeight: 1.05, marginTop: 4 }}>
            For the <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>celebration</em>.
          </div>
        </div>
        <button className="mg-iconbtn" aria-label="filter"><Icon.filter /></button>
      </div>

      <div style={{ padding: '12px 20px' }}>
        <div style={{ height: 48, borderRadius: 14, background: '#fff', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10 }}>
          <Icon.search size={18} />
          <input style={{ border: 0, outline: 0, background: 'transparent', flex: 1, fontFamily: 'var(--sans)', fontSize: 15 }} placeholder="Search photographers, florists…" />
        </div>
      </div>

      <div style={{ padding: '4px 20px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon.pin size={14} />
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)', borderBottom: '1px dashed var(--ink-mute)', paddingBottom: 1 }}>{city}</span>
        <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--terracotta)' }}>Change</span>
      </div>

      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '4px 20px 4px', scrollbarWidth: 'none' }}>
        {categories.map(c => (
          <div key={c} className={`mg-chip ${cat === c ? 'mg-chip--active' : ''}`} onClick={() => setCat(c)}>{c}</div>
        ))}
      </div>

      <div style={{ padding: '18px 20px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontSize: 13, color: 'var(--ink-mute)' }}>
          <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{vendors.length}</span> {cat.toLowerCase()}s in {city.split(',')[0]}
        </div>
        <div style={{ fontSize: 12, color: 'var(--terracotta)' }}>A–Z ↓</div>
      </div>

      <div style={{ padding: '4px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {vendors.map(v => (
          <div key={v.id} className="mg-card" style={{ padding: 10, borderRadius: 18, display: 'flex', gap: 12 }}>
            <Photo tone={v.tone} style={{ width: 100, height: 100, borderRadius: 12, flexShrink: 0 }} label="PORTFOLIO\nIMG" />
            <div style={{ flex: 1, minWidth: 0, padding: '4px 4px 4px 0', position: 'relative' }}>
              <div style={{ position: 'absolute', top: -2, right: 0, cursor: 'pointer', color: saved[v.id] ? 'var(--terracotta)' : 'var(--ink-mute)' }}
                   onClick={() => setSaved(s => ({ ...s, [v.id]: !s[v.id] }))}>
                <Icon.bookmark size={20} fill={saved[v.id] ? 'currentColor' : 'none'} />
              </div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--terracotta)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{v.cat}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 18, lineHeight: 1.15, marginTop: 4, paddingRight: 20 }}>{v.name}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Icon.pin size={11} /> {v.city.split(',')[0]}
              </div>
              <div style={{ display: 'flex', gap: 5, marginTop: 8, flexWrap: 'wrap' }}>
                {v.tags.map(t => (
                  <span key={t} style={{ fontSize: 11, padding: '3px 8px', borderRadius: 999, background: 'var(--champagne-soft)', color: 'var(--ink-soft)' }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <TabBar active="directory" />
    </div>
  );
}

Object.assign(window, { VendorDirectory });
