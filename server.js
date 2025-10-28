const express = require("express");
const passport = require("passport");
const connectDB = require("./db");
const initializePassport = require("./src/config/passport.config");
const sessionsRouter = require("./src/routes/sessions.router");

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.use(passport.initialize());
initializePassport();

app.use("/api/sessions", sessionsRouter);
app.get("/", (req, res) =>
  res.send(
    "Servidor E-commerce activo. Usa /api/sessions/register o /api/sessions/login"
  )
);

app.listen(PORT, () => {
  console.log(`🚀 Servidor activo en http://localhost:${PORT}`);
});
