export function adminAuth(req, res, next) {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(403).json({ error: "No token" });
  }

  // simple check
  if (!token.startsWith("Bearer ")) {
    return res.status(403).json({ error: "Invalid token format" });
  }

  next();
}
