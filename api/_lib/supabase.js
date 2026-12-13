/**
 * Minimal server-side Supabase REST helper.
 * Reads SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY from environment variables.
 * Never import this module in client (src/) code.
 */

export function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, '');
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return { url, serviceKey };
}

export async function supabaseRequest(path, { method = 'GET', body, headers = {} } = {}) {
  const config = getSupabaseConfig();
  if (!config) {
    throw new Error('Supabase environment variables are not configured.');
  }

  const response = await fetch(`${config.url}${path}`, {
    method,
    headers: {
      apikey: config.serviceKey,
      Authorization: `Bearer ${config.serviceKey}`,
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!response.ok) {
    const err = new Error(`Supabase request failed (${response.status})`);
    err.status = response.status;
    err.details = data;
    throw err;
  }

  return data;
}
