// MyGradHub · 11 My Bookmarks — saved vendors
// Route: /bookmarks  ·  Auth: yes

function Bookmarks() {
  const [filter, setFilter] = React.useState('All');
  const all = [
    { id: 1, name: 'Amber Light Studio', cat: 'Photographer', city: 'Portland, OR', tone: 'terra', note: 'Loved her senior portrait style' },
    { id: 2, name: 'Magnolia & Vine', cat: 'Florist', city: 'Portland, OR', tone: 'sage', note: '' },
    { id: 3, name: 'June Bloom Co.', cat: 'Photographer', city: 'Beaverton, OR', tone: 'champagne', note: 'Film, super dreamy' },
    { id: 4, name: 'Honey Table', cat: 'Catering', city: 'Portland, OR', tone: 'ink', note: 'Asked about brunch menu' },
    { id: 5, name: 'Old Mill Hall', cat: 'Venue', city: 'Beaverton, OR', tone: 'sage', note: '' },
  ];
  const cats = ['All', 'Photographer', 'Florist', 'Catering', 'Venue'];
  const visible = filter === 'All' ? all : all.filter(v => v.cat === filter);

  return (
    <div className="mg" style={{ height: '100%', overflowY: 'auto', position: 'relative', paddingBottom: 100 }}>
      <div style={{ padding: `${STATUS_BAR_H + 6}px 20px 8px`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="mg-eyebrow">{all.length} saved vendors</div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 30, lineHeight: 1.05, marginTop: 4 }}>
            Your <em style={{ color: 'var(--terracotta)', fontStyle: 'italic' }}>shortlist.</em>
          </div>
        </div>
        <button className="mg-iconbtn"><Icon.search /></button>
      </div>

      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '14px 20px 4px', scrollbarWidth: 'none' }}>
        {cats.map(c => (
          <div key={c} className={`mg-chip ${filter === c ? 'mg-chip--active' : ''}`} onClick={() => setFilter(c)}>
            {c}
            {filter === c && c !== 'All' && <span style={{ marginLeft: 4, opacity: 0.7 }}>·</span>}
          </div>
        ))}
      </div>

      <div style={{ padding: '14px 20px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {visible.map(v => (
          <div key={v.id} className="mg-card" style={{ padding: 12, borderRadius: 18, display: 'flex', gap: 12, position: 'relative' }}>
            <Photo tone={v.tone} style={{ width: 84, height: 96, borderRadius: 12, flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0, padding: '2px 0' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--terracotta)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{v.cat}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 17, lineHeight: 1.15, marginTop: 4, paddingRight: 22 }}>{v.name}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Icon.pin size={11} /> {v.city.split(',')[0]}
              </div>
              {v.note && (
                <div style={{ marginTop: 8, fontSize: 12, fontStyle: 'italic', color: 'var(--ink-soft)', fontFamily: 'var(--serif)', lineHeight: 1.35, paddingLeft: 8, borderLeft: '2px solid var(--terracotta)' }}>
                  "{v.note}"
                </div>
              )}
            </div>
            <div style={{ position: 'absolute', top: 12, right: 12, color: 'var(--terracotta)', cursor: 'pointer' }}>
              <Icon.bookmark size={18} fill="currentColor" />
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: '24px 20px 40px' }}>
        <div style={{ padding: '16px 18px', borderRadius: 16, background: 'var(--champagne-soft)', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--terracotta)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon.bookmark size={16} fill="currentColor" />
          </div>
          <div style={{ fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.45 }}>
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Tip.</span>{' '}
            Add a private note to any saved vendor — only you can see it.
          </div>
        </div>
      </div>

      <TabBar active="bookmarks" />
    </div>
  );
}

Object.assign(window, { Bookmarks });
