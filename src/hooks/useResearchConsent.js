import { useState, useCallback } from 'react';

const CONSENT_KEY = 'pls-research-consent-v1';
const ANON_ID_KEY = 'pls-anon-id-v1';

function generateOpaqueId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const rand = Math.random().toString(36).slice(2, 10);
  const time = Date.now().toString(36);
  return `anon_${time}_${rand}`;
}

export function getAnonymousSessionId() {
  try {
    let id = localStorage.getItem(ANON_ID_KEY);
    if (!id || !/^[a-zA-Z0-9_-]{8,128}$/.test(id)) {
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

  const setConsent = useCallback((nextValue) => {
    const enabled = Boolean(nextValue);
    try {
      localStorage.setItem(CONSENT_KEY, enabled ? 'true' : 'false');
    } catch {
      // storage full or private mode — silently ignore
    }
    setConsentState(enabled);
    setAnonymousId(enabled ? getAnonymousSessionId() : null);
  }, []);

  return { consent, setConsent, anonymousId };
}
