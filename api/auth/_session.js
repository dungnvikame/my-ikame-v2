'use strict';

const ALLOWED_DOMAIN = 'ikameglobal.com';
const DEFAULT_GOOGLE_CLIENT_ID =
  '1069523596917-5jmuscrnitkplmelubcpumqi1qr0dcc3.apps.googleusercontent.com';
const ID_TOKEN_COOKIE = 'ikame_google_id_token';

function getGoogleClientId() {
  return (process.env.GOOGLE_CLIENT_ID || DEFAULT_GOOGLE_CLIENT_ID).trim();
}

function parseCookies(req) {
  const header = req.headers && req.headers.cookie;
  const out = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      out[key] = decodeURIComponent(val);
    } catch {
      out[key] = val;
    }
  }
  return out;
}

function serializeCookie(name, value, opts = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`];
  parts.push(`Path=${opts.path || '/'}`);
  if (typeof opts.maxAge === 'number') parts.push(`Max-Age=${opts.maxAge}`);
  if (opts.httpOnly !== false) parts.push('HttpOnly');
  if (opts.secure) parts.push('Secure');
  parts.push(`SameSite=${opts.sameSite || 'Lax'}`);
  return parts.join('; ');
}

function getOrigin(req) {
  const protoHeader = (req.headers['x-forwarded-proto'] || '').toString().split(',')[0].trim();
  const hostHeader = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().split(',')[0].trim();
  const proto =
    protoHeader ||
    (hostHeader.startsWith('localhost') || hostHeader.startsWith('127.0.0.1') ? 'http' : 'https');
  return `${proto}://${hostHeader}`;
}

function isSecureOrigin(origin) {
  return origin.startsWith('https://');
}

function isAllowedCompanyEmail(email, hd) {
  if (!email || typeof email !== 'string') return false;
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedHd = (hd || '').trim().toLowerCase();
  return normalizedEmail.endsWith(`@${ALLOWED_DOMAIN}`) && normalizedHd === ALLOWED_DOMAIN;
}

async function verifyGoogleIdToken(idToken) {
  if (!idToken || typeof idToken !== 'string' || idToken.length < 20 || idToken.length > 4096) {
    return { ok: false, reason: 'invalid_token' };
  }

  const clientId = getGoogleClientId();
  try {
    const res = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
    );
    if (!res.ok) {
      return { ok: false, reason: 'invalid_token' };
    }

    const claims = await res.json();

    // 1. Verify token audience & issuer strictly match Google + our Client ID
    if (claims.aud !== clientId) {
      return { ok: false, reason: 'invalid_audience' };
    }
    if (claims.iss !== 'https://accounts.google.com' && claims.iss !== 'accounts.google.com') {
      return { ok: false, reason: 'invalid_issuer' };
    }

    // 2. Verify token has not expired
    const expSec = Number(claims.exp || 0);
    if (!Number.isFinite(expSec) || expSec * 1000 <= Date.now()) {
      return { ok: false, reason: 'token_expired' };
    }

    // 3. Verify email is verified and belongs strictly to @ikameglobal.com Google Workspace
    const emailVerified = claims.email_verified === true || claims.email_verified === 'true';
    const email = (claims.email || '').trim().toLowerCase();
    const hd = (claims.hd || '').trim().toLowerCase();

    if (!emailVerified || !isAllowedCompanyEmail(email, hd)) {
      const domain = email.includes('@') ? email.split('@')[1] : 'unknown';
      return { ok: false, reason: 'domain_not_allowed', domain };
    }

    return {
      ok: true,
      expSec,
      user: {
        email,
        name: claims.name || email.split('@')[0],
        picture: claims.picture || '',
        hd,
      },
    };
  } catch {
    return { ok: false, reason: 'verify_network_error' };
  }
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  if (chunks.length === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return {};
  }
}

function setNoStore(res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
}

function clearAuthCookies(secure) {
  const opts = {
    httpOnly: true,
    secure,
    sameSite: 'Lax',
    maxAge: 0,
    path: '/',
  };
  return [
    serializeCookie(ID_TOKEN_COOKIE, '', opts),
    serializeCookie('ikame_proto_session', '', opts),
    serializeCookie('ikame_oauth_state', '', opts),
  ];
}

module.exports = {
  ALLOWED_DOMAIN,
  DEFAULT_GOOGLE_CLIENT_ID,
  ID_TOKEN_COOKIE,
  getGoogleClientId,
  parseCookies,
  serializeCookie,
  getOrigin,
  isSecureOrigin,
  isAllowedCompanyEmail,
  verifyGoogleIdToken,
  readJsonBody,
  setNoStore,
  clearAuthCookies,
};
