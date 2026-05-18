'use client';

import Link from 'next/link';
import { useState, useTransition } from 'react';
import type { Vendor } from '@/domain/vendor';
import { adminDeleteVendor, adminToggleVendorVisibility } from '@/app/actions';
import { IconEdit, IconTrash, IconEye } from '@/components/ui/icons';

interface Props {
  vendor: Vendor;
}

export function AdminVendorActions({ vendor }: Props) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isDeleting, startDeleting] = useTransition();
  const [isToggling, startToggling] = useTransition();

  function handleToggle() {
    startToggling(async () => {
      await adminToggleVendorVisibility(vendor.id, !vendor.visible);
    });
  }

  function handleDelete() {
    startDeleting(async () => {
      await adminDeleteVendor(vendor.id);
    });
  }

  return (
    <>
      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
        <button
          onClick={handleToggle}
          disabled={isToggling}
          title={vendor.visible ? 'Hide vendor' : 'Show vendor'}
          style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--paper)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: vendor.visible ? 'var(--sage)' : 'var(--ink-mute)', cursor: 'pointer' }}
        >
          <IconEye size={14} />
        </button>
        <Link
          href={`/admin/vendors?edit=${vendor.id}`}
          style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--paper)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)' }}
        >
          <IconEdit size={14} />
        </Link>
        <button
          onClick={() => setShowConfirm(true)}
          style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--paper)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-mute)', cursor: 'pointer' }}
        >
          <IconTrash size={14} />
        </button>
      </div>

      {showConfirm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          <div className="mg-card" style={{ width: '100%', maxWidth: 430, borderRadius: '22px 22px 0 0', padding: 24 }}>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 20, margin: '0 0 8px' }}>Remove this vendor?</p>
            <p style={{ fontSize: 14, color: 'var(--ink-mute)', margin: '0 0 4px', lineHeight: 1.5 }}>
              <strong>{vendor.name}</strong> will be removed from the directory. This cannot be undone.
            </p>
            <p style={{ fontSize: 12, color: 'var(--ink-mute)', margin: '0 0 20px', lineHeight: 1.5 }}>
              Past inquiries for this vendor are retained.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setShowConfirm(false)} className="mg-btn mg-btn--ghost" style={{ flex: 1 }}>Cancel</button>
              <button onClick={handleDelete} className="mg-btn mg-btn--danger" disabled={isDeleting} style={{ flex: 1 }}>
                {isDeleting ? <span className="mg-spinner" /> : 'Remove vendor'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
