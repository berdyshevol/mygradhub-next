'use client';

import { useState, useTransition } from 'react';
import type { Inquiry } from '@/domain/inquiry';
import { adminDeleteInquiry, adminMarkInquiryRead } from '@/app/actions';
import { IconTrash } from '@/components/ui/icons';

interface Props {
  inquiry: Inquiry;
}

export function AdminInquiryActions({ inquiry }: Props) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isDeleting, startDeleting] = useTransition();
  const [isMarking, startMarking] = useTransition();

  function handleMarkRead() {
    if (inquiry.read) return;
    startMarking(async () => {
      await adminMarkInquiryRead(inquiry.id);
    });
  }

  function handleDelete() {
    startDeleting(async () => {
      await adminDeleteInquiry(inquiry.id);
    });
  }

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
        {!inquiry.read && (
          <button
            onClick={handleMarkRead}
            disabled={isMarking}
            style={{ fontSize: 11, fontFamily: 'var(--mono)', letterSpacing: '0.06em', color: 'var(--sage)', background: 'none', border: '1px solid var(--sage)', borderRadius: 6, padding: '4px 8px', cursor: 'pointer', whiteSpace: 'nowrap' }}
          >
            MARK READ
          </button>
        )}
        <button
          onClick={() => setShowConfirm(true)}
          style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--paper)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-mute)', cursor: 'pointer', alignSelf: 'flex-end' }}
        >
          <IconTrash size={13} />
        </button>
      </div>

      {showConfirm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          <div className="mg-card" style={{ width: '100%', maxWidth: 430, borderRadius: '22px 22px 0 0', padding: 24 }}>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 20, margin: '0 0 8px' }}>Delete this inquiry?</p>
            <p style={{ fontSize: 14, color: 'var(--ink-mute)', margin: '0 0 20px', lineHeight: 1.5 }}>
              This cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setShowConfirm(false)} className="mg-btn mg-btn--ghost" style={{ flex: 1 }}>Cancel</button>
              <button onClick={handleDelete} className="mg-btn mg-btn--danger" disabled={isDeleting} style={{ flex: 1 }}>
                {isDeleting ? <span className="mg-spinner" /> : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
