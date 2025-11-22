const express = require("express");
const passport = require("passport");
const connectDB = require("./src/db");
const initializePassport = require("./src/config/passport.config");
const config = require("./src/config/config");
const sessionsRouter = require("./src/routes/sessions.router");
const cartsRouter = require("./src/routes/carts.router");
const productsRouter = require("./src/routes/products.router");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.use(passport.initialize());
initializePassport();

app.use("/api/sessions", sessionsRouter);
app.use("/api/carts", cartsRouter);
app.use("/api/products", productsRouter);

app.listen(config.port, () => {
  console.log(`🚀 Servidor activo en http://localhost:${config.port}`);
});
