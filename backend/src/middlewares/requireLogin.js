export function requireLogin(req, res, next) {
  if (!req.session.userId)
    return res.status(401).json({ message: "Connectez-vous pour continuer." });
  next();
}
