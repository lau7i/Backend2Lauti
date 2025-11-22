const checkRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).send({ status: "error", error: "No autorizado" });
    }
    if (!roles.includes(req.user.role)) {
      return res
        .status(403)
        .send({ status: "error", error: "No tienes permisos suficientes" });
    }
    next();
  };
};

module.exports = { checkRole };
