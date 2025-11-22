const jwt = require("jsonwebtoken");
const UserModel = require("../dao/models/user.model");
const UserDTO = require("../dao/dtos/user.dto");
const { createHash, isValidPassword } = require("../utils/crypt");
const { sendMail } = require("../utils/mailer");
const config = require("../config/config");

const register = async (req, res) => {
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
    const user = await UserModel.create(newUser);
    res
      .status(201)
      .send({ status: "success", message: "Usuario registrado", user });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await UserModel.findOne({ email });
    if (!user || !isValidPassword(user, password)) {
      return res
        .status(401)
        .send({ status: "error", error: "Credenciales inválidas" });
    }
    const token = jwt.sign({ user: new UserDTO(user) }, config.jwtSecret, {
      expiresIn: "1h",
    });
    res.send({ status: "success", access_token: token });
  } catch (error) {
    res.status(500).send({ status: "error", error: "Error interno" });
  }
};

const current = (req, res) => {
  const userDTO = new UserDTO(req.user);
  res.send({ status: "success", user: userDTO });
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await UserModel.findOne({ email });
    if (!user)
      return res
        .status(404)
        .send({ status: "error", error: "Usuario no encontrado" });

    const token = jwt.sign({ email }, config.jwtSecret, { expiresIn: "1h" });
    const resetLink = `http://localhost:${config.port}/reset-password?token=${token}`;

    await sendMail(
      email,
      "Restablecer Contraseña",
      `<a href="${resetLink}">Click aquí para restablecer tu contraseña</a>`
    );

    res.send({ status: "success", message: "Correo enviado" });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

const resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;
  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    const user = await UserModel.findOne({ email: decoded.email });

    if (!user)
      return res
        .status(404)
        .send({ status: "error", error: "Usuario no encontrado" });

    if (isValidPassword(user, newPassword)) {
      return res
        .status(400)
        .send({ status: "error", error: "No puedes usar la misma contraseña" });
    }

    user.password = createHash(newPassword);
    await user.save();

    res.send({ status: "success", message: "Contraseña actualizada" });
  } catch (error) {
    res
      .status(400)
      .send({ status: "error", error: "Token inválido o expirado" });
  }
};

module.exports = { register, login, current, forgotPassword, resetPassword };
