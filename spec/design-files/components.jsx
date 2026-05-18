// MyGradHub — shared components and icons

// Status bar height (under iOS dynamic island) — shared across pages
const STATUS_BAR_H = 54;

// ────────────────────────────────────────────────────────────
// Icons (24x24, stroke 1.6)
// ────────────────────────────────────────────────────────────
const Icon = {
  cap: (p) => (
    <svg width={p?.size || 22} height={p?.size || 22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 9l10-4 10 4-10 4L2 9z"/>
      <path d="M6 11v4c0 1.5 2.7 3 6 3s6-1.5 6-3v-4"/>
      <path d="M22 9v5"/>
    </svg>
  ),
  home: (p) => (
    <svg width={p?.size || 22} height={p?.size || 22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9.5z"/>
    </svg>
  ),
  search: (p) => (
    <svg width={p?.size || 22} height={p?.size || 22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7"/>
      <path d="M21 21l-4.3-4.3"/>
    </svg>
  ),
  bookmark: (p) => (
    <svg width={p?.size || 22} height={p?.size || 22} viewBox="0 0 24 24" fill={p?.fill || "none"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h12v18l-6-4-6 4V3z"/>
    </svg>
  ),
  user: (p) => (
    <svg width={p?.size || 22} height={p?.size || 22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/>
      <path d="M3 21c1-4.5 5-7 9-7s8 2.5 9 7"/>
    </svg>
  ),
  share: (p) => (
    <svg width={p?.size || 18} height={p?.size || 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v13"/>
      <path d="M7 8l5-5 5 5"/>
      <path d="M20 14v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6"/>
    </svg>
  ),
  plus: (p) => (
    <svg width={p?.size || 18} height={p?.size || 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M12 5v14M5 12h14"/>
    </svg>
  ),
  arrow: (p) => (
    <svg width={p?.size || 16} height={p?.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 5l7 7-7 7"/>
    </svg>
  ),
  back: (p) => (
    <svg width={p?.size || 18} height={p?.size || 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M11 5l-7 7 7 7"/>
    </svg>
  ),
  close: (p) => (
    <svg width={p?.size || 18} height={p?.size || 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18"/>
    </svg>
  ),
  filter: (p) => (
    <svg width={p?.size || 18} height={p?.size || 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18M6 12h12M10 18h4"/>
    </svg>
  ),
  pin: (p) => (
    <svg width={p?.size || 14} height={p?.size || 14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s-7-7-7-12a7 7 0 0114 0c0 5-7 12-7 12z"/>
      <circle cx="12" cy="10" r="2.5"/>
    </svg>
  ),
  mail: (p) => (
    <svg width={p?.size || 16} height={p?.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2"/>
      <path d="M3 7l9 6 9-6"/>
    </svg>
  ),
  phone: (p) => (
    <svg width={p?.size || 16} height={p?.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>
    </svg>
  ),
  star: (p) => (
    <svg width={p?.size || 14} height={p?.size || 14} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.9 6.9L22 10l-5.5 4.7L18 22l-6-3.6L6 22l1.5-7.3L2 10l7.1-1.1L12 2z"/>
    </svg>
  ),
  edit: (p) => (
    <svg width={p?.size || 16} height={p?.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20h4l11-11-4-4L4 16v4z"/>
      <path d="M14 6l4 4"/>
    </svg>
  ),
  trash: (p) => (
    <svg width={p?.size || 16} height={p?.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>
    </svg>
  ),
  check: (p) => (
    <svg width={p?.size || 16} height={p?.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5L20 7"/>
    </svg>
  ),
  google: (p) => (
    <svg width={p?.size || 18} height={p?.size || 18} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.6c-.2 1.3-1 2.4-2 3.1v2.6h3.3c1.9-1.8 3-4.4 3-7.5z"/>
      <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.6c-.9.6-2.1 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H3v2.6A10 10 0 0012 22z"/>
      <path fill="#FBBC04" d="M6.4 13.9A6 6 0 016 12c0-.7.1-1.3.4-1.9V7.5H3a10 10 0 000 9l3.4-2.6z"/>
      <path fill="#EA4335" d="M12 5.8c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 003 7.5l3.4 2.6C7.2 7.5 9.4 5.8 12 5.8z"/>
    </svg>
  ),
};

// ────────────────────────────────────────────────────────────
// Wordmark
// ────────────────────────────────────────────────────────────
function Wordmark({ size = 20 }) {
  return (
    <div className="mg-topbar__wordmark" style={{ fontSize: size }}>
      MyGrad<em>Hub</em>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// TopBar — replaces iOS nav for in-app screens
// ────────────────────────────────────────────────────────────
function TopBar({ left, right, center }) {
  return (
    <div className="mg-topbar" style={{ paddingTop: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 40 }}>
        {left}
      </div>
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
        {center}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 40, justifyContent: 'flex-end' }}>
        {right}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// TabBar — bottom nav for authenticated screens
// ────────────────────────────────────────────────────────────
function TabBar({ active = 'home', onChange }) {
  // 3 tabs only — Home is the family Dashboard (i.e. "my graduate");
  // "Vendors" goes to the public directory; "Saved" to bookmarks.
  const tabs = [
    { key: 'home', label: 'Home', icon: Icon.home },
    { key: 'directory', label: 'Vendors', icon: Icon.search },
    { key: 'bookmarks', label: 'Saved', icon: Icon.bookmark },
  ];
  return (
    <div className="mg-tabbar">
      {tabs.map(t => {
        const I = t.icon;
        const isActive = t.key === active;
        return (
          <div key={t.key} className={`mg-tab ${isActive ? 'mg-tab--active' : ''}`} onClick={() => onChange?.(t.key)}>
            <I />
            <span>{t.label}</span>
          </div>
        );
      })}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Photo — striped placeholder with caption
// ────────────────────────────────────────────────────────────
function Photo({ label, tone = 'champagne', style, children, ...rest }) {
  const cls = tone === 'terra' ? 'mg-photo mg-photo--terra'
    : tone === 'sage' ? 'mg-photo mg-photo--sage'
    : tone === 'ink' ? 'mg-photo mg-photo--ink'
    : 'mg-photo';
  return (
    <div className={cls} style={style} {...rest}>
      {children || (label ? <span>{label}</span> : null)}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Confetti — sprinkled dots in brand colors
// ────────────────────────────────────────────────────────────
function Confetti({ seed = 1, count = 14 }) {
  // Deterministic positions
  const rand = (i, s) => {
    const x = Math.sin(i * 9301 + s * 49297) * 233280;
    return x - Math.floor(x);
  };
  const colors = ['#B8462A', '#C99A4A', '#6F7A52', '#1F1611', '#E8C9BC'];
  return (
    <div className="mg-confetti">
      {Array.from({ length: count }).map((_, i) => {
        const x = rand(i, seed) * 100;
        const y = rand(i + 100, seed) * 100;
        const size = 4 + rand(i + 200, seed) * 6;
        const c = colors[i % colors.length];
        const rot = rand(i + 300, seed) * 360;
        const shape = i % 3;
        return (
          <span key={i} style={{
            left: `${x}%`, top: `${y}%`,
            width: shape === 2 ? size * 0.4 : size,
            height: size,
            background: c,
            borderRadius: shape === 0 ? '999px' : shape === 1 ? '2px' : '0',
            transform: `rotate(${rot}deg)`,
            opacity: 0.85,
          }} />
        );
      })}
    </div>
  );
}

Object.assign(window, { Icon, Wordmark, TopBar, TabBar, Photo, Confetti, STATUS_BAR_H });
