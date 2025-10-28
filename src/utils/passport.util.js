const passport = require("passport");

const passportCall = (strategy) => {
  return (req, res, next) => {
    passport.authenticate(strategy, (err, user, info) => {
      if (err) return next(err);

      if (!user) {
        return res.status(401).send({
          status: "error",
          error: info.message || "Token inválido o no proporcionado",
        });
      }

      req.user = user;
      next();
    })(req, res, next);
  };
};

module.exports = passportCall;
