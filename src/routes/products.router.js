const { Router } = require("express");
const passportCall = require("../utils/passport.util");
const { checkRole } = require("../middleware/auth.middleware");
const productsController = require("../controllers/products.controller");

const router = Router();

router.get("/", productsController.getProducts);
router.post(
  "/",
  passportCall("jwt"),
  checkRole(["admin"]),
  productsController.createProduct
);
router.put(
  "/:pid",
  passportCall("jwt"),
  checkRole(["admin"]),
  productsController.updateProduct
);
router.delete(
  "/:pid",
  passportCall("jwt"),
  checkRole(["admin"]),
  productsController.deleteProduct
);

module.exports = router;
