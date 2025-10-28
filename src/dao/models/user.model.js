const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: true },
  password: { type: String, required: true },
  cart: { type: mongoose.Schema.Types.ObjectId, ref: "Carts" },
  role: { type: String, enum: ["user", "admin"], default: "user" },
});

const UserModel = mongoose.model("Users", userSchema);
module.exports = UserModel;
