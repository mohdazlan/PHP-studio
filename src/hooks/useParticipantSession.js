import { useState, useEffect, useCallback } from 'react';

export const SESSION_KEY = 'pls-participant-session-v1';
export const PROGRESS_KEY = 'pls-progress-v2';
export const CONSENT_KEY = 'pls-research-consent-v1';
export const ANON_ID_KEY = 'pls-anon-id-v1';
export const SESSION_EVENT = 'pls-session-changed';

export function getParticipantSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.participantCode || !parsed?.token) return null;
    return parsed;
  } catch {
    return null;
  }
}

function readLocalProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function notifySessionChanged() {
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new Event(SESSION_EVENT));
  }
}

/**
 * Sync updated progress or consent to Supabase for a signed-in participant.
 */
export async function syncParticipantState({ progress, consent } = {}) {
  const session = getParticipantSession();
  if (!session) return;
  try {
    await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'save_state',
        token: session.token,
        progress,
        consent,
      }),
      keepalive: true,
    });
  } catch {
    // Offline/network errors never block student learning
  }
}

async function callAuthApi(payload) {
  const res = await fetch('/api/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Authentication failed.');
  }
  return data;
}

export function useParticipantSession() {
  const [session, setSession] = useState(getParticipantSession);

  useEffect(() => {
    function handleSync() {
      setSession(getParticipantSession());
    }
    window.addEventListener(SESSION_EVENT, handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener(SESSION_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, []);

  const applyAuthenticatedState = useCallback((data, { mergeLocalProgress }) => {
    const nextSession = {
      participantCode: data.participantCode,
      token: data.token,
    };
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
      localStorage.setItem(ANON_ID_KEY, data.participantCode);
      localStorage.setItem(CONSENT_KEY, data.consent ? 'true' : 'false');

      const mergedProgress = mergeLocalProgress
        ? { ...readLocalProgress(), ...(data.progress || {}) }
        : data.progress || {};
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(mergedProgress));
    } catch {
      // ignore storage errors
    }
    setSession(nextSession);
    notifySessionChanged();
  }, []);

  const login = useCallback(
    async (participantCode, pin) => {
      const data = await callAuthApi({
        action: 'login',
        participantCode,
        pin,
      });
      applyAuthenticatedState(data, { mergeLocalProgress: true });
      return data;
    },
    [applyAuthenticatedState]
  );

  const register = useCallback(
    async (participantCode, pin) => {
      let localConsent = false;
      try {
        localConsent = localStorage.getItem(CONSENT_KEY) === 'true';
      } catch {
        localConsent = false;
      }

      const data = await callAuthApi({
        action: 'register',
        participantCode,
        pin,
        progress: readLocalProgress(),
        consent: localConsent,
      });
      applyAuthenticatedState(data, { mergeLocalProgress: true });
      return data;
    },
    [applyAuthenticatedState]
  );

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(PROGRESS_KEY);
      localStorage.removeItem(CONSENT_KEY);
      localStorage.removeItem(ANON_ID_KEY);
    } catch {
      // ignore storage errors
    }
    setSession(null);
    notifySessionChanged();
  }, []);

  return { session, login, register, logout };
}
