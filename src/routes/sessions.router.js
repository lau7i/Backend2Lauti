const { Router } = require("express");
const jwt = require("jsonwebtoken");
const UserModel = require("../dao/models/user.model");
const { createHash, isValidPassword } = require("../utils/crypt");
const passportCall = require("../utils/passport.util");
const router = Router();

const SECRET_JWT = "SECRETO_DEL_CURSO_CODER";

router.post("/register", async (req, res) => {
  const { first_name, last_name, email, age, password } = req.body;
  try {
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .send({ status: "error", error: "El email ya está registrado." });
    }

    const newUser = {
      first_name,
      last_name,
      email,
      age,
      password: createHash(password),
    };

    let user = await UserModel.create(newUser);
    res.status(201).send({
      status: "success",
      message: "Usuario registrado con éxito.",
      user: user,
    });
  } catch (error) {
    res
      .status(500)
      .send({ status: "error", error: "Error al registrar: " + error.message });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await UserModel.findOne({ email });

    if (!user || !isValidPassword(user, password)) {
      return res
        .status(401)
        .send({ status: "error", error: "Credenciales inválidas" });
    }

    const payload = {
      user: {
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        role: user.role,
        _id: user._id,
      },
    };

    const token = jwt.sign(payload, SECRET_JWT, { expiresIn: "1h" });

    res.send({
      status: "success",
      message: "Login exitoso",
      access_token: token,
    });
  } catch (error) {
    res.status(500).send({ status: "error", error: "Error interno en login" });
  }
});

router.get("/current", passportCall("jwt"), (req, res) => {
  res.send({
    status: "success",
    message: "Usuario autenticado y válido",
    user: req.user,
  });
});

module.exports = router;
