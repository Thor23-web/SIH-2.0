function requireRole(...roles) {
  return (req, res, next) => {
    const r = req.session?.user?.role;
    if (r && roles.includes(r)) return next();
    return res.status(403).json({ error: 'Forbidden' });
  };
}

module.exports = { requireRole };
