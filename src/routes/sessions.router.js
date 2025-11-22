const { Router } = require("express");
const passportCall = require("../utils/passport.util");
const sessionsController = require("../controllers/sessions.controller");

const router = Router();

router.post("/register", sessionsController.register);
router.post("/login", sessionsController.login);
router.get("/current", passportCall("jwt"), sessionsController.current);
router.post("/forgot-password", sessionsController.forgotPassword);
router.post("/reset-password", sessionsController.resetPassword);

module.exports = router;
