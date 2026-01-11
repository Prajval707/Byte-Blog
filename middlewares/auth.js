const { validateToken } = require("../services/auth");

function checkForAuthCookie(cookieName) {
  return (req, res, next) => {

    // ✅ FIX 1: use req.cookies (plural)
    const tokenCookieValue = req.cookies[cookieName];

    // ✅ FIX 2: stop execution if no token
    if (!tokenCookieValue) {
      return next();
    }

    try {
      const userPayload = validateToken(tokenCookieValue);
      req.user = userPayload;
    } catch (error) {
      // invalid token → ignore
      req.user = null;
    }

    next();
  };
}

module.exports = { checkForAuthCookie };
