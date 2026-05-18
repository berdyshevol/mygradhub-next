'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toggleBookmark } from '@/app/actions';
import { IconBookmark } from '@/components/ui/icons';
import { Toast } from '@/components/ui/toast';

interface Props {
  vendorId: string;
  initialSaved: boolean;
  isLoggedIn: boolean;
}

export function VendorBookmarkButton({ vendorId, initialSaved, isLoggedIn }: Props) {
  const router = useRouter();
  const [saved, setSaved] = useState(initialSaved);
  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState('');

  async function handleClick() {
    if (!isLoggedIn) {
      setToast('Log in to save vendors');
      setTimeout(() => router.push(`/login?next=/vendors/${vendorId}`), 1500);
      return;
    }
    setSaved(s => !s);
    startTransition(async () => {
      await toggleBookmark(vendorId, saved);
    });
  }

  return (
    <>
      <button
        className="mg-iconbtn"
        onClick={handleClick}
        disabled={isPending}
        aria-label={saved ? 'Remove bookmark' : 'Save vendor'}
        style={{ color: saved ? 'var(--terracotta)' : 'var(--ink)' }}
      >
        <IconBookmark size={20} fill={saved ? 'currentColor' : 'none'} />
      </button>
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </>
  );
}
