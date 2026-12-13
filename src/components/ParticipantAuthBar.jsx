import React, { useState } from 'react';
import { useParticipantSession } from '../hooks/useParticipantSession';

/**
 * ParticipantAuthBar
 * Lets students sign in / register / log out with an anonymous participant code + PIN
 * so progress and research pairing stay synced across lab PCs and personal devices.
 */
export default function ParticipantAuthBar() {
  const { session, login, register, logout } = useParticipantSession();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [code, setCode] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      if (mode === 'register') {
        await register(code, pin);
      } else {
        await login(code, pin);
      }
      setCode('');
      setPin('');
      setOpen(false);
    } catch (err) {
      setError(err.message || 'Could not complete sign-in.');
    } finally {
      setBusy(false);
    }
  }

  if (session) {
    return (
      <div className="participant-status">
        <span className="participant-badge" title="Signed-in anonymous participant code">
          Code: <strong>{session.participantCode}</strong>
        </span>
        <button
          type="button"
          className="header-auth-btn"
          onClick={logout}
        >
          Log out
        </button>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        className="header-auth-btn"
        onClick={() => { setOpen(true); setError(''); }}
      >
        Participant Login
      </button>

      {open && (
        <div
          className="auth-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="participant-auth-title"
          onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
        >
          <div className="auth-modal">
            <div className="auth-modal-header">
              <h2 id="participant-auth-title">
                {mode === 'login' ? 'Participant Sign In' : 'Create Participant Code'}
              </h2>
              <button
                type="button"
                className="auth-modal-close"
                aria-label="Close"
                onClick={() => setOpen(false)}
              >
                ×
              </button>
            </div>

            <p className="auth-modal-note">
              Use your anonymous participant code (e.g. <code>P101</code> or{' '}
              <code>KOP-01</code>) to save progress across devices.{' '}
              <strong>Never enter your name or student matric ID.</strong>
            </p>

            <div className="auth-mode-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                className={`auth-mode-tab${mode === 'login' ? ' active' : ''}`}
                onClick={() => { setMode('login'); setError(''); }}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                className={`auth-mode-tab${mode === 'register' ? ' active' : ''}`}
                onClick={() => { setMode('register'); setError(''); }}
              >
                New Code
              </button>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              <label>
                <span>Participant Code</span>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. P101"
                  autoComplete="off"
                  spellCheck={false}
                  required
                />
              </label>
              <label>
                <span>4–8 Digit PIN</span>
                <input
                  type="password"
                  inputMode="numeric"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="e.g. 2468"
                  autoComplete="off"
                  required
                />
              </label>

              {error && (
                <p className="ai-hint-error" role="alert">
                  {error}
                </p>
              )}

              <div className="auth-form-actions">
                <button type="submit" className="button primary" disabled={busy}>
                  {busy
                    ? 'Please wait…'
                    : mode === 'login'
                      ? 'Sign In'
                      : 'Save & Continue'}
                </button>
                <button
                  type="button"
                  className="button text"
                  onClick={() => setOpen(false)}
                >
                  Continue as guest
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
