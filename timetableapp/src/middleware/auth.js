// src/middleware/auth.js
export function ensureAuth(req, res, next) {
  if (req.session?.user) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

export function ensureRole(...roles) {
  return (req, res, next) => {
    const role = req.session?.user?.role;
    if (role && roles.includes(role)) return next();
    return res.status(403).json({ error: 'Forbidden' });
  };
}
