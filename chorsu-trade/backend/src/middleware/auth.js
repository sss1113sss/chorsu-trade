const { verifyToken } = require("../utils/jwt");

// Attaches req.user if a valid Bearer token is present. Does NOT reject the
// request if there's no token — used for routes that work for both guests
// and logged-in buyers (e.g. placing an order).
function optionalAuth(req, _res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (token) {
    try {
      req.user = verifyToken(token);
    } catch (e) {
      // ignore invalid/expired token, treat as guest
    }
  }
  next();
}

// Rejects the request if there's no valid token.
function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Authentication required" });
  try {
    req.user = verifyToken(token);
    next();
  } catch (e) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

// Rejects the request unless the authenticated user has one of the given roles.
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: "Authentication required" });
    if (!roles.includes(req.user.role)) return res.status(403).json({ error: "Forbidden for this role" });
    next();
  };
}

module.exports = { optionalAuth, requireAuth, requireRole };
