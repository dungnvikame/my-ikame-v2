'use strict';

const {
  ID_TOKEN_COOKIE,
  parseCookies,
  getOrigin,
  isSecureOrigin,
  verifyGoogleIdToken,
  setNoStore,
  clearAuthCookies,
} = require('./_session');

module.exports = async function handler(req, res) {
  setNoStore(res);

  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const cookies = parseCookies(req);
  const idToken = cookies[ID_TOKEN_COOKIE];
  if (!idToken) {
    res.status(200).json({
      authenticated: false,
      configured: true,
    });
    return;
  }

  const verified = await verifyGoogleIdToken(idToken);
  if (!verified.ok) {
    const secure = isSecureOrigin(getOrigin(req));
    res.setHeader('Set-Cookie', clearAuthCookies(secure));
    res.status(200).json({
      authenticated: false,
      configured: true,
    });
    return;
  }

  res.status(200).json({
    authenticated: true,
    configured: true,
    user: verified.user,
  });
};
