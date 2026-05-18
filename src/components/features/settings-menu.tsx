'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/infrastructure/supabase/client';
import { IconSettings } from '@/components/ui/icons';

export function SettingsMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  }

  return (
    <div ref={menuRef} style={{ position: 'relative' }}>
      <button
        className="mg-iconbtn"
        style={{ width: 36, height: 36 }}
        onClick={() => setOpen(o => !o)}
        aria-label="Settings"
        aria-expanded={open}
      >
        <IconSettings size={18} />
      </button>

      {open && (
        <div
          className="mg-card"
          style={{ position: 'absolute', right: 0, top: 44, minWidth: 160, zIndex: 30, borderRadius: 14, overflow: 'hidden', padding: 4 }}
          role="menu"
        >
          <button
            onClick={handleLogout}
            role="menuitem"
            style={{ width: '100%', padding: '12px 16px', textAlign: 'left', background: 'none', border: 0, fontSize: 14, color: '#dc2626', cursor: 'pointer', borderRadius: 10 }}
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
