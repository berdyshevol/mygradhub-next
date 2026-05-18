// MyGradHub · 13 Admin — Inquiries
// Route: /admin/inquiries  ·  Auth: admin only

function AdminInquiries() {
  const [openId, setOpenId] = React.useState(2);
  const inquiries = [
    {
      id: 1, isNew: true, from: 'Maria Lopez', email: 'maria.l@example.com',
      vendor: 'Amber Light Studio', vendorCat: 'Photographer',
      date: 'May 14 · 9:42a', preview: 'Hi! We\'re planning Carmen\'s graduation party for June 7. Hoping you might be available…',
    },
    {
      id: 2, isNew: true, from: 'Diana Chen', email: 'diana@example.com',
      vendor: 'Honey Table', vendorCat: 'Catering',
      date: 'May 13 · 4:18p', preview: 'Could you put together a brunch menu for around 40 people? We were thinking Saturday June 14 at our home. Sophia loves strawberries, fresh bread, anything light.',
    },
    {
      id: 3, isNew: true, from: 'Rob Patel', email: 'rpatel@example.com',
      vendor: 'Magnolia & Vine', vendorCat: 'Florist',
      date: 'May 13 · 11:02a', preview: 'Looking for centerpieces and a small bouquet for our daughter. Class of 2026…',
    },
    {
      id: 4, isNew: false, from: 'Allie Kim', email: 'allie@example.com',
      vendor: 'Wren & Field', vendorCat: 'Photographer',
      date: 'May 12 · 2:30p', preview: 'Wanted to check availability for May 28 afternoon. Outdoor portraits in the park…',
    },
    {
      id: 5, isNew: false, from: 'Mark Reyes', email: 'mark.r@example.com',
      vendor: 'Old Mill Hall', vendorCat: 'Venue',
      date: 'May 11 · 6:45p', preview: 'Is the hall available evening of June 14? How many people does it seat?',
    },
  ];

  const open = inquiries.find(i => i.id === openId);

  if (open) {
    return (
      <div className="mg" style={{ height: '100%', overflowY: 'auto', position: 'relative' }}>
        <div style={{ paddingTop: STATUS_BAR_H + 4, background: 'var(--ink)', color: 'var(--paper)' }}>
          <div style={{ padding: '10px 18px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <button onClick={() => setOpenId(null)} style={{
              width: 36, height: 36, borderRadius: 999, background: 'rgba(247,241,232,0.15)',
              border: '1px solid rgba(247,241,232,0.2)', color: 'var(--paper)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}><Icon.back /></button>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--terracotta-soft)' }}>
                INQUIRY · #{String(open.id).padStart(4, '0')}
              </div>
              <div style={{ fontSize: 14, fontFamily: 'var(--serif)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {open.vendor}
              </div>
            </div>
          </div>
        </div>

        {/* From */}
        <div style={{ padding: '20px 22px 0' }}>
          <hr className="mg-ribbon mg-ribbon--short" />
          <div className="mg-eyebrow" style={{ marginTop: 10, marginBottom: 8 }}>From</div>
          <a
            href={`mailto:${open.email}?subject=Re: your inquiry about ${open.vendor}`}
            className="mg-card"
            style={{
              padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 12,
              textDecoration: 'none', color: 'inherit',
            }}
          >
            <div style={{ width: 40, height: 40, borderRadius: 999, background: 'var(--terracotta)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--serif)', fontSize: 18, flexShrink: 0 }}>
              {open.from.split(' ').map(p => p[0]).join('').slice(0, 2)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 500 }}>{open.from}</div>
              <div style={{ fontSize: 12, color: 'var(--terracotta)', marginTop: 2, fontFamily: 'var(--mono)', overflow: 'hidden', textOverflow: 'ellipsis', textDecoration: 'underline' }}>
                {open.email}
              </div>
            </div>
            <Icon.mail size={14} />
          </a>
          <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 8 }}>
            Sent {open.date}
          </div>
        </div>

        {/* Message */}
        <div style={{ padding: '24px 22px 0' }}>
          <hr className="mg-ribbon mg-ribbon--short" />
          <div className="mg-eyebrow" style={{ marginTop: 10, marginBottom: 10 }}>Message</div>
          <div style={{ padding: '14px 16px', background: '#fff', borderRadius: 14, fontSize: 14, lineHeight: 1.5, color: 'var(--ink-soft)' }}>
            {open.preview}
          </div>
        </div>

        {/* Vendor card */}
        <div style={{ padding: '24px 22px 0' }}>
          <hr className="mg-ribbon mg-ribbon--short" />
          <div className="mg-eyebrow" style={{ marginTop: 10, marginBottom: 10 }}>Sent to vendor</div>
          <div className="mg-card" style={{ padding: 10, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <Photo tone="champagne" style={{ width: 44, height: 44, borderRadius: 8, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: 'var(--terracotta)', fontFamily: 'var(--mono)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{open.vendorCat}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 16, marginTop: 2 }}>{open.vendor}</div>
            </div>
            <Icon.arrow size={14} />
          </div>
        </div>

        {/* Reply action */}
        <div style={{ padding: '28px 22px 60px' }}>
          <a
            href={`mailto:${open.email}?subject=Re: your inquiry about ${open.vendor}`}
            className="mg-btn mg-btn--primary mg-btn--block"
            style={{ textDecoration: 'none' }}
          >
            <Icon.mail size={14} /> Reply to {open.from.split(' ')[0]}
          </a>
        </div>
      </div>
    );
  }

  // List view — every inquiry, no status filter
  return (
    <div className="mg" style={{ height: '100%', overflowY: 'auto', position: 'relative', paddingBottom: 90 }}>
      <div style={{ paddingTop: STATUS_BAR_H + 4, background: 'var(--ink)', color: 'var(--paper)' }}>
        <div style={{ padding: '10px 18px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.14em', background: 'var(--terracotta)', color: '#fff', padding: '3px 8px', borderRadius: 4 }}>ADMIN</div>
            <Wordmark size={17} />
          </div>
          <button style={{ width: 36, height: 36, borderRadius: 999, background: 'rgba(247,241,232,0.15)', border: '1px solid rgba(247,241,232,0.2)', color: 'var(--paper)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon.user size={16} />
          </button>
        </div>

        <div style={{ padding: '0 18px 0', display: 'flex', gap: 6 }}>
          <div style={{ padding: '8px 14px', borderRadius: '10px 10px 0 0', fontSize: 13, color: 'rgba(247,241,232,0.7)' }}>
            Vendors <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--terracotta-soft)', marginLeft: 4 }}>236</span>
          </div>
          <div style={{ padding: '8px 14px', borderRadius: '10px 10px 0 0', fontSize: 13, background: 'var(--paper)', color: 'var(--ink)', fontWeight: 500 }}>
            Inquiries <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--terracotta)', marginLeft: 4 }}>127</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '18px 20px 0' }}>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.05, margin: 0 }}>
          Family <em style={{ color: 'var(--terracotta)', fontStyle: 'italic' }}>notes</em>
        </h1>
        <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 4 }}>
          Every inquiry sent through the platform — newest first.
        </div>
      </div>

      {/* List */}
      <div style={{ padding: '18px 20px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {inquiries.map(i => (
          <div key={i.id} onClick={() => setOpenId(i.id)} style={{
            background: '#fff', borderRadius: 14, padding: '14px 14px',
            border: '1px solid var(--line)', cursor: 'pointer',
            position: 'relative', display: 'flex', flexDirection: 'column', gap: 8,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                {i.isNew && (
                  <div style={{ width: 7, height: 7, borderRadius: 999, background: 'var(--terracotta)', flexShrink: 0 }} />
                )}
                <div style={{ fontSize: 14, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{i.from}</div>
              </div>
              <div style={{ fontSize: 11, color: 'var(--ink-mute)', fontFamily: 'var(--mono)', flexShrink: 0 }}>
                {i.date}
              </div>
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--terracotta)', fontFamily: 'var(--mono)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              → {i.vendor}
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.4, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
              {i.preview}
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
}

Object.assign(window, { AdminInquiries });
