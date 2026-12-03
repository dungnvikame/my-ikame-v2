'use strict';

const {
  ID_TOKEN_COOKIE,
  serializeCookie,
  getOrigin,
  isSecureOrigin,
  verifyGoogleIdToken,
  readJsonBody,
  setNoStore,
  clearAuthCookies,
} = require('./_session');

module.exports = async function handler(req, res) {
  setNoStore(res);

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'method_not_allowed' });
    return;
  }

  const origin = getOrigin(req);
  const secure = isSecureOrigin(origin);
  const body = await readJsonBody(req);
  const credential = typeof body.credential === 'string' ? body.credential.trim() : '';

  if (!credential) {
    res.setHeader('Set-Cookie', clearAuthCookies(secure));
    res.status(400).json({ ok: false, error: 'missing_credential' });
    return;
  }

  const result = await verifyGoogleIdToken(credential);
  if (!result.ok) {
    res.setHeader('Set-Cookie', clearAuthCookies(secure));
    const status = result.reason === 'domain_not_allowed' ? 403 : 401;
    res.status(status).json({
      ok: false,
      error: result.reason,
      domain: result.domain || null,
    });
    return;
  }

  const remainingSec = Math.max(60, Math.min(3600, result.expSec - Math.floor(Date.now() / 1000)));
  res.setHeader(
    'Set-Cookie',
    serializeCookie(ID_TOKEN_COOKIE, credential, {
      httpOnly: true,
      secure,
      sameSite: 'Lax',
      maxAge: remainingSec,
      path: '/',
    })
  );

  res.status(200).json({
    ok: true,
    user: result.user,
  });
};
