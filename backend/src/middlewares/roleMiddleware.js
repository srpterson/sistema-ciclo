export function requireGestao(req, res, next) {
  if (!req.user) {
    return res.status(401).json({
      error: "Usuário não autenticado"
    });
  }

  if (req.user.role !== "GESTAO") {
    return res.status(403).json({
      error: "Acesso negado"
    });
  }

  next();
}