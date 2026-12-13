import { getSupabaseConfig, supabaseRequest } from './_lib/supabase.js';
import {
  validateParticipantCode,
  validatePin,
  hashPin,
  verifyPin,
  signSessionToken,
  verifySessionToken,
  sanitizeProgressMap,
} from './_lib/participantAuth.js';

function readJsonBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  return req.body;
}

async function fetchParticipant(code) {
  const rows = await supabaseRequest(
    `/rest/v1/participants?participant_code=eq.${encodeURIComponent(code)}&select=participant_code,pin_hash,consent,progress`,
    { method: 'GET' }
  );
  return Array.isArray(rows) ? rows[0] || null : null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  if (!getSupabaseConfig()) {
    return res.status(500).json({ error: 'Participant account storage is not configured.' });
  }

  const body = readJsonBody(req);
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ error: 'Invalid JSON request body.' });
  }

  const { action } = body;

  if (action === 'register') {
    const codeRes = validateParticipantCode(body.participantCode);
    if (codeRes.error) return res.status(400).json({ error: codeRes.error });

    const pinRes = validatePin(body.pin);
    if (pinRes.error) return res.status(400).json({ error: pinRes.error });

    try {
      const existing = await fetchParticipant(codeRes.code);
      if (existing) {
        return res.status(409).json({
          error: 'This participant code is already registered. Use Sign In instead.',
        });
      }

      const progress = sanitizeProgressMap(body.progress);
      const consent = Boolean(body.consent);
      const pinHash = hashPin(pinRes.pin);

      await supabaseRequest('/rest/v1/participants', {
        method: 'POST',
        headers: { Prefer: 'return=minimal' },
        body: {
          participant_code: codeRes.code,
          pin_hash: pinHash,
          consent,
          progress,
        },
      });

      return res.status(201).json({
        participantCode: codeRes.code,
        consent,
        progress,
        token: signSessionToken(codeRes.code),
      });
    } catch {
      return res.status(502).json({ error: 'Unable to register participant code right now.' });
    }
  }

  if (action === 'login') {
    const codeRes = validateParticipantCode(body.participantCode);
    if (codeRes.error) return res.status(400).json({ error: codeRes.error });

    const pinRes = validatePin(body.pin);
    if (pinRes.error) return res.status(400).json({ error: pinRes.error });

    try {
      const existing = await fetchParticipant(codeRes.code);
      if (!existing || !verifyPin(pinRes.pin, existing.pin_hash)) {
        return res.status(401).json({ error: 'Invalid participant code or PIN.' });
      }

      return res.status(200).json({
        participantCode: existing.participant_code,
        consent: Boolean(existing.consent),
        progress: sanitizeProgressMap(existing.progress),
        token: signSessionToken(existing.participant_code),
      });
    } catch {
      return res.status(502).json({ error: 'Unable to sign in right now.' });
    }
  }

  if (action === 'save_state') {
    const tokenCode = verifySessionToken(body.token);
    if (!tokenCode) {
      return res.status(401).json({ error: 'Invalid or expired participant session.' });
    }

    try {
      const existing = await fetchParticipant(tokenCode);
      if (!existing) {
        return res.status(404).json({ error: 'Participant not found.' });
      }

      const mergedProgress = {
        ...sanitizeProgressMap(existing.progress),
        ...sanitizeProgressMap(body.progress),
      };
      const nextConsent =
        typeof body.consent === 'boolean' ? body.consent : Boolean(existing.consent);

      await supabaseRequest(
        `/rest/v1/participants?participant_code=eq.${encodeURIComponent(tokenCode)}`,
        {
          method: 'PATCH',
          headers: { Prefer: 'return=minimal' },
          body: {
            progress: mergedProgress,
            consent: nextConsent,
            updated_at: new Date().toISOString(),
          },
        }
      );

      return res.status(200).json({
        participantCode: tokenCode,
        consent: nextConsent,
        progress: mergedProgress,
      });
    } catch {
      return res.status(502).json({ error: 'Unable to save participant state right now.' });
    }
  }

  return res.status(400).json({ error: 'Unsupported action.' });
}
