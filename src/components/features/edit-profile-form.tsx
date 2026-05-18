'use client';

import { useState, useTransition } from 'react';
import type { GraduationProfile } from '@/domain/graduation-profile';
import { createProfile, updateProfile, deleteProfile } from '@/app/actions';
import { generateSlug, isValidSlug } from '@/lib/utils';
import { IconLock, IconEye, IconTrash } from '@/components/ui/icons';

interface Props {
  profile: GraduationProfile | null;
}

export function EditProfileForm({ profile }: Props) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, startDeleting] = useTransition();

  const [form, setForm] = useState({
    graduateName: profile?.graduateName ?? '',
    school: profile?.school ?? '',
    graduationYear: profile?.graduationYear?.toString() ?? new Date().getFullYear().toString(),
    city: profile?.city ?? '',
    personalNote: profile?.personalNote ?? '',
    whatsNext: profile?.whatsNext ?? '',
    slug: profile?.slug ?? '',
    visibility: profile?.visibility ?? 'public' as 'public' | 'private',
    passcode: '',
  });

  const [slugEdited, setSlugEdited] = useState(!!profile);
  const [slugWarning, setSlugWarning] = useState(false);

  function handleNameChange(name: string) {
    setForm(f => ({
      ...f,
      graduateName: name,
      slug: slugEdited ? f.slug : generateSlug(name),
    }));
  }

  function handleSlugChange(slug: string) {
    const clean = slug.toLowerCase().replace(/[^a-z0-9-]/g, '');
    setForm(f => ({ ...f, slug: clean }));
    setSlugEdited(true);
    if (profile && clean !== profile.slug) setSlugWarning(true);
    else setSlugWarning(false);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    if (!form.graduateName || !form.school || !form.city || !form.slug) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!isValidSlug(form.slug)) {
      setError('URL may only contain lowercase letters, numbers, and hyphens.');
      return;
    }
    const year = parseInt(form.graduationYear, 10);
    if (isNaN(year) || year < 2000 || year > 2040) {
      setError('Enter a valid graduation year (2000–2040).');
      return;
    }
    if (form.visibility === 'private' && !profile?.hasPasscode && !form.passcode) {
      setError('Please set a passcode for your private page.');
      return;
    }
    if (form.passcode && form.passcode.length < 4) {
      setError('Passcode must be at least 4 characters.');
      return;
    }

    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.set(k, v));

    startTransition(async () => {
      if (profile) {
        const result = await updateProfile(profile.id, data);
        if (result?.error) setError(result.error);
      } else {
        await createProfile(data);
      }
    });
  }

  async function handleDelete() {
    if (!profile) return;
    startDeleting(async () => {
      await deleteProfile(profile.id);
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {error && (
        <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 12, padding: '12px 16px', fontSize: 14, color: '#dc2626' }}>
          {error}
        </div>
      )}

      <div className="mg-field">
        <label className="mg-field-label" htmlFor="graduateName">Graduate&apos;s name *</label>
        <input id="graduateName" className="mg-input" value={form.graduateName} onChange={e => handleNameChange(e.target.value)} placeholder="Sophia Chen" required />
      </div>

      <div className="mg-field">
        <label className="mg-field-label" htmlFor="school">School / institution *</label>
        <input id="school" className="mg-input" value={form.school} onChange={e => setForm(f => ({ ...f, school: e.target.value }))} placeholder="Lincoln High School" required />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div className="mg-field">
          <label className="mg-field-label" htmlFor="graduationYear">Grad year *</label>
          <input id="graduationYear" className="mg-input" value={form.graduationYear} onChange={e => setForm(f => ({ ...f, graduationYear: e.target.value }))} placeholder="2026" type="number" min={2000} max={2040} required />
        </div>
        <div className="mg-field">
          <label className="mg-field-label" htmlFor="city">City *</label>
          <input id="city" className="mg-input" value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} placeholder="Portland, OR" required />
        </div>
      </div>

      <div className="mg-field">
        <label className="mg-field-label" htmlFor="personalNote">Personal note (optional)</label>
        <textarea id="personalNote" className="mg-textarea" value={form.personalNote} onChange={e => setForm(f => ({ ...f, personalNote: e.target.value }))} placeholder="A message to your graduate…" rows={3} />
      </div>

      <div className="mg-field">
        <label className="mg-field-label" htmlFor="whatsNext">What&apos;s next (optional)</label>
        <input id="whatsNext" className="mg-input" value={form.whatsNext} onChange={e => setForm(f => ({ ...f, whatsNext: e.target.value }))} placeholder="Attending Oregon State, Fall 2026" />
      </div>

      <hr className="mg-ribbon" style={{ width: '100%', margin: '4px 0' }} />

      <div className="mg-field">
        <label className="mg-field-label" htmlFor="slug">Page URL *</label>
        <div style={{ display: 'flex', alignItems: 'center', background: '#fff', border: '1px solid var(--line)', borderRadius: 14, overflow: 'hidden' }}>
          <span style={{ padding: '0 12px', fontSize: 13, color: 'var(--ink-mute)', whiteSpace: 'nowrap', borderRight: '1px solid var(--line)', height: 50, display: 'flex', alignItems: 'center', fontFamily: 'var(--mono)' }}>
            /grad/
          </span>
          <input
            id="slug"
            style={{ flex: 1, border: 0, outline: 0, padding: '0 14px', fontSize: 15, height: 50, fontFamily: 'var(--mono)', background: 'transparent' }}
            value={form.slug}
            onChange={e => handleSlugChange(e.target.value)}
            placeholder="sophia-chen"
          />
        </div>
        {slugWarning && (
          <p style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 6 }}>
            ⚠️ Changing your URL will break any links you&apos;ve previously shared.
          </p>
        )}
      </div>

      {/* Visibility */}
      <div>
        <p className="mg-field-label" style={{ marginBottom: 8 }}>Visibility</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {(['public', 'private'] as const).map(v => (
            <label key={v} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 14, border: `1px solid ${form.visibility === v ? 'var(--terracotta)' : 'var(--line)'}`, background: form.visibility === v ? 'rgba(184,70,42,0.04)' : '#fff', cursor: 'pointer' }}>
              <input type="radio" name="visibility" value={v} checked={form.visibility === v} onChange={() => setForm(f => ({ ...f, visibility: v }))} style={{ display: 'none' }} />
              {v === 'public' ? <IconEye size={16} /> : <IconLock size={16} />}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>
                  {v === 'public' ? 'Anyone with the link' : 'Private — passcode required'}
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 2 }}>
                  {v === 'public' ? 'No login required to view your page' : 'Visitors must enter a passcode'}
                </div>
              </div>
              <div style={{ width: 18, height: 18, borderRadius: '50%', border: `2px solid ${form.visibility === v ? 'var(--terracotta)' : 'var(--line)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {form.visibility === v && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--terracotta)' }} />}
              </div>
            </label>
          ))}
        </div>

        {form.visibility === 'private' && (
          <div className="mg-field" style={{ marginTop: 12 }}>
            <label className="mg-field-label" htmlFor="passcode">
              Passcode{profile?.hasPasscode ? ' (leave blank to keep existing)' : ' *'}
            </label>
            <input
              id="passcode"
              className="mg-input"
              type="password"
              value={form.passcode}
              onChange={e => setForm(f => ({ ...f, passcode: e.target.value }))}
              placeholder="At least 4 characters"
              minLength={4}
              autoComplete="new-password"
            />
          </div>
        )}
      </div>

      <button type="submit" className="mg-btn mg-btn--primary mg-btn--block" disabled={isPending} style={{ marginTop: 8 }}>
        {isPending ? <span className="mg-spinner" /> : profile ? 'Save changes' : 'Create my page'}
      </button>

      {profile && (
        <>
          <hr style={{ border: 0, borderTop: '1px solid var(--line)' }} />
          {!showDeleteConfirm ? (
            <button
              type="button"
              onClick={() => setShowDeleteConfirm(true)}
              style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#dc2626', background: 'none', border: 0, cursor: 'pointer', padding: '8px 0' }}
            >
              <IconTrash size={14} /> Delete this page
            </button>
          ) : (
            <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 14, padding: 16 }}>
              <p style={{ fontSize: 14, fontWeight: 500, color: '#dc2626', margin: '0 0 6px' }}>Are you sure?</p>
              <p style={{ fontSize: 13, color: 'var(--ink-soft)', margin: '0 0 14px', lineHeight: 1.5 }}>
                This will permanently delete your page and all photos. This cannot be undone.
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(false)}
                  className="mg-btn mg-btn--ghost mg-btn--sm"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="mg-btn mg-btn--danger mg-btn--sm"
                  disabled={isDeleting}
                  style={{ flex: 1 }}
                >
                  {isDeleting ? <span className="mg-spinner" /> : 'Yes, delete'}
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </form>
  );
}
