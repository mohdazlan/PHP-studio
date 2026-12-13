import crypto from 'node:crypto';

const CODE_PATTERN = /^[A-Za-z0-9_-]{4,32}$/;
const PIN_PATTERN = /^\d{4,8}$/;
// Block Malaysian polytechnic matric numbers (e.g. 20DIT24F2003, 10DDT23F1001) & numeric IDs/ICs
const MATRIC_ID_PATTERN = /^\d{2}[A-Za-z]{2,5}\d{2}[A-Za-z]\d{3,}$/;
const NUMERIC_ID_PATTERN = /^\d{6,}$/;

export function normalizeParticipantCode(raw) {
  if (typeof raw !== 'string') return '';
  return raw.trim().toUpperCase();
}

export function validateParticipantCode(raw) {
  const code = normalizeParticipantCode(raw);
  if (!CODE_PATTERN.test(code)) {
    return {
      error: 'Participant code must be 4-32 characters (letters, numbers, _ or - only).',
    };
  }
  if (MATRIC_ID_PATTERN.test(code) || NUMERIC_ID_PATTERN.test(code)) {
    return {
      error: 'Do not use your student matric number or IC. Choose an anonymous participant code (e.g. P101 or KOP-01).',
    };
  }
  return { code };
}

export function validatePin(raw) {
  if (typeof raw !== 'string' || !PIN_PATTERN.test(raw.trim())) {
    return { error: 'PIN must be 4 to 8 digits.' };
  }
  return { pin: raw.trim() };
}

export function hashPin(pin) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(pin, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPin(pin, storedHash) {
  if (!storedHash || typeof storedHash !== 'string' || !storedHash.includes(':')) {
    return false;
  }
  const [salt, expectedHex] = storedHash.split(':');
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(pin, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function getSigningSecret() {
  return (
    process.env.SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    'dev-only-insecure-secret'
  );
}

export function signSessionToken(participantCode) {
  const payload = Buffer.from(
    JSON.stringify({ code: participantCode, iat: Date.now() })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed?.code || !CODE_PATTERN.test(parsed.code)) return null;
    return parsed.code;
  } catch {
    return null;
  }
}

export function sanitizeProgressMap(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const clean = {};
  for (const [key, val] of Object.entries(raw)) {
    if (/^\d+\/[a-z0-9-]+$/.test(key) && val === true) {
      clean[key] = true;
    }
  }
  return clean;
}
