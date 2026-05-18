'use client';

import { useState, type ReactNode } from 'react';

interface CopyLinkButtonProps {
  url: string;
  label?: ReactNode;
}

export function CopyLinkButton({ url, label = 'Copy' }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      if (navigator.share) {
        await navigator.share({ url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }
    } catch {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }

  return (
    <button
      onClick={handleCopy}
      style={{
        background: 'var(--terracotta)',
        color: '#fff',
        border: 0,
        borderRadius: 8,
        padding: '7px 12px',
        fontSize: 12,
        fontWeight: 500,
        fontFamily: 'var(--sans)',
        cursor: 'pointer',
        flexShrink: 0,
      }}
    >
      {copied ? 'Copied ✓' : label}
    </button>
  );
}
