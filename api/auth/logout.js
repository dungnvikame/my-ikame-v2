'use strict';

const { getOrigin, isSecureOrigin, setNoStore, clearAuthCookies } = require('./_session');

module.exports = async function handler(req, res) {
  setNoStore(res);

  const origin = getOrigin(req);
  const secure = isSecureOrigin(origin);
  res.setHeader('Set-Cookie', clearAuthCookies(secure));

  if (req.method === 'POST') {
    res.status(200).json({ ok: true });
    return;
  }

  res.writeHead(302, { Location: `${origin}/` });
  res.end();
};
