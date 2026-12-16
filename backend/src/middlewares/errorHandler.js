export function errorHandler(error, req, res, next) {
  console.error(error.message);
  // LAB: les détails SQL sont volontairement exposés.
  res
    .status(error.status || 500)
    .json({ message: error.sqlMessage || error.message || "Erreur serveur." });
}
