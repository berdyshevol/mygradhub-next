// MyGradHub · 02 Sign Up — create family account
// Route: /signup  ·  Auth: none

function SignUp() {
  return (
    <div className="mg" style={{ height: '100%', overflowY: 'auto', position: 'relative', background: 'var(--paper)' }}>
      <div style={{ padding: `${STATUS_BAR_H + 6}px 20px 0`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="mg-iconbtn" aria-label="back"><Icon.back /></button>
        <Wordmark size={17} />
        <div style={{ width: 40 }} />
      </div>

      <div style={{ padding: '40px 22px 0', position: 'relative' }}>
        <Confetti seed={9} count={9} />
        <div className="mg-eyebrow" style={{ position: 'relative' }}>Welcome in</div>
        <h1 className="mg-display" style={{ fontSize: 36, margin: '10px 0 8px', position: 'relative' }}>
          Start your<br/><em>celebration.</em>
        </h1>
        <p style={{ fontSize: 14.5, color: 'var(--ink-soft)', margin: '0 0 28px', lineHeight: 1.5, maxWidth: 300 }}>
          Make a page for your graduate in under five minutes. Always free for families.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="mg-field">
            <label className="mg-field-label">Your name</label>
            <input className="mg-input" placeholder="Diana Chen" defaultValue="" />
          </div>
          <div className="mg-field">
            <label className="mg-field-label">Email</label>
            <input className="mg-input" placeholder="diana@example.com" type="email" />
          </div>
          <div className="mg-field">
            <label className="mg-field-label">Password</label>
            <input className="mg-input" placeholder="At least 8 characters" type="password" />
          </div>
        </div>

        <button className="mg-btn mg-btn--primary mg-btn--block" style={{ marginTop: 22 }}>Create account</button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '20px 0', color: 'var(--ink-mute)', fontSize: 12, fontFamily: 'var(--mono)', letterSpacing: '0.1em' }}>
          <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
          OR
          <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
        </div>

        <button className="mg-btn mg-btn--ghost mg-btn--block">
          <Icon.google /> Continue with Google
        </button>

        <p style={{ marginTop: 22, fontSize: 12.5, color: 'var(--ink-mute)', lineHeight: 1.5 }}>
          By creating an account, you agree to our <span style={{ color: 'var(--ink)', textDecoration: 'underline' }}>Terms</span> and <span style={{ color: 'var(--ink)', textDecoration: 'underline' }}>Privacy Policy</span>.
        </p>

        <div style={{ textAlign: 'center', margin: '32px 0 40px', fontSize: 14, color: 'var(--ink-soft)' }}>
          Already have an account?{' '}
          <span style={{ color: 'var(--terracotta)', fontWeight: 500 }}>Log in</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SignUp });
