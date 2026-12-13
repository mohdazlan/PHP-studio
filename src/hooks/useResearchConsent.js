import { useState, useEffect, useCallback } from 'react';
import {
  CONSENT_KEY,
  ANON_ID_KEY,
  SESSION_EVENT,
  getParticipantSession,
  syncParticipantState,
} from './useParticipantSession.js';

function generateOpaqueId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const rand = Math.random().toString(36).slice(2, 10);
  const time = Date.now().toString(36);
  return `anon_${time}_${rand}`;
}

export function getAnonymousSessionId() {
  const session = getParticipantSession();
  if (session?.participantCode) {
    return session.participantCode;
  }

  try {
    let id = localStorage.getItem(ANON_ID_KEY);
    if (!id || !/^[a-zA-Z0-9_-]{4,128}$/.test(id)) {
      id = generateOpaqueId();
      localStorage.setItem(ANON_ID_KEY, id);
    }
    return id;
  } catch {
    return generateOpaqueId();
  }
}

export function hasResearchConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * useResearchConsent()
 * Manages explicit student opt-in on /research for anonymous attempt logging.
 * Nothing is logged unless consent === true.
 */
export function useResearchConsent() {
  const [consent, setConsentState] = useState(hasResearchConsent);
  const [anonymousId, setAnonymousId] = useState(() =>
    hasResearchConsent() ? getAnonymousSessionId() : null
  );

  useEffect(() => {
    function handleSync() {
      const active = hasResearchConsent();
      setConsentState(active);
      setAnonymousId(active ? getAnonymousSessionId() : null);
    }
    if (typeof window !== 'undefined') {
      window.addEventListener(SESSION_EVENT, handleSync);
      window.addEventListener('storage', handleSync);
      return () => {
        window.removeEventListener(SESSION_EVENT, handleSync);
        window.removeEventListener('storage', handleSync);
      };
    }
  }, []);

  const setConsent = useCallback((nextValue) => {
    const enabled = Boolean(nextValue);
    try {
      localStorage.setItem(CONSENT_KEY, enabled ? 'true' : 'false');
    } catch {
      // storage full or private mode — silently ignore
    }
    setConsentState(enabled);
    setAnonymousId(enabled ? getAnonymousSessionId() : null);
    syncParticipantState({ consent: enabled });
  }, []);

  return { consent, setConsent, anonymousId };
}
