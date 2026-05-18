// MyGradHub · 04 Forgot Password — single page, 3 states
// Route: /forgot-password  ·  Auth: none
// Flow: enter email → check inbox (sent) → set new password

function ForgotPassword() {
  // 3-state machine: 'email' → 'sent' → 'reset'
  const [step, setStep] = React.useState('email');

  return (
    <div className="mg" style={{ height: '100%', overflowY: 'auto', background: 'var(--paper)' }}>
      <div style={{ padding: `${STATUS_BAR_H + 6}px 20px 0`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="mg-iconbtn" onClick={() => step === 'email' ? null : setStep(step === 'sent' ? 'email' : 'sent')}>
          <Icon.back />
        </button>
        <Wordmark size={17} />
        <div style={{ width: 40 }} />
      </div>

      {/* Step pip indicator */}
      <div style={{ padding: '14px 22px 0', display: 'flex', gap: 6, alignItems: 'center' }}>
        {['email', 'sent', 'reset'].map((s, i) => {
          const idx = ['email', 'sent', 'reset'].indexOf(step);
          const active = i <= idx;
          return (
            <div key={s} style={{
              height: 3, flex: 1, borderRadius: 999,
              background: active ? 'var(--terracotta)' : 'var(--line)',
            }} />
          );
        })}
      </div>

      {step === 'email' && <StepEmail onSubmit={() => setStep('sent')} />}
      {step === 'sent' && <StepSent onReset={() => setStep('reset')} />}
      {step === 'reset' && <StepReset />}
    </div>
  );
}

function StepEmail({ onSubmit }) {
  return (
    <div style={{ padding: '42px 22px 0' }}>
      <div className="mg-eyebrow">Step 1 of 3</div>
      <h1 className="mg-display" style={{ fontSize: 32, margin: '8px 0 12px' }}>
        Forgot your<br/><em>password?</em>
      </h1>
      <p style={{ fontSize: 14.5, color: 'var(--ink-soft)', margin: '0 0 24px', lineHeight: 1.5 }}>
        Type the email you signed up with and we'll send you a link to reset it.
      </p>

      <div className="mg-field">
        <label className="mg-field-label">Email</label>
        <input className="mg-input" placeholder="diana@example.com" defaultValue="diana@example.com" />
      </div>

      <button className="mg-btn mg-btn--primary mg-btn--block" style={{ marginTop: 20 }} onClick={onSubmit}>
        Send reset link
      </button>

      <div style={{ textAlign: 'center', margin: '28px 0', fontSize: 13.5, color: 'var(--ink-soft)' }}>
        Remembered it? <span style={{ color: 'var(--terracotta)', fontWeight: 500 }}>Log in</span>
      </div>
    </div>
  );
}

function StepSent({ onReset }) {
  return (
    <div style={{ padding: '42px 22px 0', textAlign: 'center', position: 'relative' }}>
      <Confetti seed={11} count={8} />
      <div className="mg-eyebrow" style={{ position: 'relative' }}>Step 2 of 3</div>

      <div style={{
        width: 84, height: 84, borderRadius: 999,
        background: 'var(--terracotta)', color: '#fff',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        margin: '20px 0 16px', position: 'relative',
      }}>
        <Icon.mail size={36} />
      </div>

      <h1 className="mg-display" style={{ fontSize: 32, margin: '4px 0 12px', position: 'relative' }}>
        Check your <em>email.</em>
      </h1>
      <p style={{ fontSize: 14.5, color: 'var(--ink-soft)', margin: '0 0 6px', lineHeight: 1.5, position: 'relative' }}>
        We sent a reset link to
      </p>
      <p style={{ fontFamily: 'var(--mono)', fontSize: 14, color: 'var(--ink)', margin: '0 0 28px', position: 'relative' }}>
        diana@example.com
      </p>

      <div style={{
        background: 'var(--champagne-soft)', borderRadius: 16,
        padding: '14px 18px', fontSize: 12.5, color: 'var(--ink-soft)',
        lineHeight: 1.5, maxWidth: 300, margin: '0 auto', textAlign: 'left',
        display: 'flex', gap: 10, alignItems: 'flex-start',
      }}>
        <div style={{ color: 'var(--terracotta)', marginTop: 1 }}><Icon.mail size={14} /></div>
        <div>
          <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Didn't get it?</span>{' '}
          Check spam, or wait 30 seconds and we'll let you resend.
        </div>
      </div>

      <button className="mg-btn mg-btn--ghost mg-btn--block" style={{ marginTop: 22 }} onClick={onReset}>
        Preview: set new password →
      </button>
      <div style={{ marginTop: 10, fontSize: 11, color: 'var(--ink-mute)', textAlign: 'center', fontFamily: 'var(--mono)', letterSpacing: '0.06em' }}>
        IN PRODUCTION, STEP 3 OPENS FROM THE EMAIL LINK
      </div>

      <div style={{ marginTop: 32, fontSize: 13, color: 'var(--ink-soft)' }}>
        Wrong email? <span style={{ color: 'var(--terracotta)', fontWeight: 500 }}>Use a different one</span>
      </div>
    </div>
  );
}

function StepReset() {
  return (
    <div style={{ padding: '42px 22px 60px' }}>
      <div className="mg-eyebrow">Step 3 of 3</div>
      <h1 className="mg-display" style={{ fontSize: 32, margin: '8px 0 12px' }}>
        A new<br/><em>password.</em>
      </h1>
      <p style={{ fontSize: 14.5, color: 'var(--ink-soft)', margin: '0 0 24px', lineHeight: 1.5 }}>
        Make it something memorable. Eight characters or more.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="mg-field">
          <label className="mg-field-label">New password</label>
          <input className="mg-input" type="password" defaultValue="••••••••••" />
        </div>
        <div className="mg-field">
          <label className="mg-field-label">Confirm password</label>
          <input className="mg-input" type="password" defaultValue="••••••••••" />
        </div>
      </div>

      <div style={{ marginTop: 14 }}>
        <div style={{ display: 'flex', gap: 4, height: 4 }}>
          <div style={{ flex: 1, background: 'var(--sage)', borderRadius: 999 }} />
          <div style={{ flex: 1, background: 'var(--sage)', borderRadius: 999 }} />
          <div style={{ flex: 1, background: 'var(--sage)', borderRadius: 999 }} />
          <div style={{ flex: 1, background: 'var(--line)', borderRadius: 999 }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11.5, fontFamily: 'var(--mono)', letterSpacing: '0.06em' }}>
          <span style={{ color: 'var(--sage)' }}>STRONG</span>
          <span style={{ color: 'var(--ink-mute)' }}>10 / 8 MIN</span>
        </div>
      </div>

      <button className="mg-btn mg-btn--primary mg-btn--block" style={{ marginTop: 22 }}>
        <Icon.check /> Update password
      </button>

      <div style={{ marginTop: 32 }}>
        <hr className="mg-ribbon mg-ribbon--short" />
        <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 10, lineHeight: 1.5 }}>
          For your safety, this will sign you out of all other devices.
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ForgotPassword });
