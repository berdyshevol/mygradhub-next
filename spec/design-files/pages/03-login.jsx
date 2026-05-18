// MyGradHub · 03 Log In — return user login
// Route: /login  ·  Auth: none

function LogIn() {
  return (
    <div className="mg" style={{ height: '100%', overflowY: 'auto', position: 'relative' }}>
      <div style={{ padding: `${STATUS_BAR_H + 6}px 20px 0`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="mg-iconbtn" aria-label="back"><Icon.back /></button>
        <Wordmark size={17} />
        <div style={{ width: 40 }} />
      </div>

      <div style={{ padding: '52px 22px 0' }}>
        <div className="mg-eyebrow">Good to see you</div>
        <h1 className="mg-display" style={{ fontSize: 36, margin: '10px 0 28px' }}>
          Welcome<br/><em>back.</em>
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="mg-field">
            <label className="mg-field-label">Email</label>
            <input className="mg-input" placeholder="you@example.com" defaultValue="diana@example.com" />
          </div>
          <div className="mg-field">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <label className="mg-field-label">Password</label>
              <span style={{ fontSize: 12, color: 'var(--terracotta)' }}>Forgot?</span>
            </div>
            <input className="mg-input" type="password" defaultValue="••••••••" />
          </div>
        </div>

        <button className="mg-btn mg-btn--primary mg-btn--block" style={{ marginTop: 22 }}>Log in</button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '20px 0', color: 'var(--ink-mute)', fontSize: 12, fontFamily: 'var(--mono)', letterSpacing: '0.1em' }}>
          <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
          OR
          <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
        </div>

        <button className="mg-btn mg-btn--ghost mg-btn--block">
          <Icon.google /> Continue with Google
        </button>

        <div style={{ textAlign: 'center', margin: '40px 0', fontSize: 14, color: 'var(--ink-soft)' }}>
          New here?{' '}
          <span style={{ color: 'var(--terracotta)', fontWeight: 500 }}>Create an account</span>
        </div>

        <div style={{ margin: '32px auto 40px', maxWidth: 280, padding: '16px 18px', borderRadius: 16, background: 'var(--champagne-soft)', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <div style={{ width: 32, height: 32, borderRadius: 999, background: 'var(--terracotta)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon.cap size={18} />
          </div>
          <div style={{ fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.45 }}>
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Just here to view a page?</span>{' '}
            No account needed — open the link your family sent you.
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { LogIn });
