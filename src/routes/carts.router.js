const { Router } = require("express");
const passportCall = require("../utils/passport.util");
const { checkRole } = require("../middleware/auth.middleware");
const cartsController = require("../controllers/carts.controller");

const router = Router();

router.post(
  "/:cid/purchase",
  passportCall("jwt"),
  checkRole(["user"]),
  cartsController.purchaseCart
);

module.exports = router;
