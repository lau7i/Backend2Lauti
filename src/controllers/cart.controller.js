const TicketModel = require("../dao/models/ticket.model");
const UserModel = require("../dao/models/user.model");
const ProductModel = require("../dao/models/product.model");
const { v4: uuidv4 } = require("uuid");
const { sendMail } = require("../utils/mailer");

const purchaseCart = async (req, res) => {
  const { cid } = req.params;
  try {
    const user = await UserModel.findById(req.user._id).populate("cart");
    if (!user.cart || user.cart._id.toString() !== cid) {
      return res
        .status(404)
        .send({ status: "error", error: "Carrito no encontrado" });
    }

    const cart = user.cart;
    let totalAmount = 0;
    const productsNotPurchased = [];
    const productsPurchased = [];

    for (const item of cart.products) {
      const product = await ProductModel.findById(item.product);
      if (product && product.stock >= item.quantity) {
        product.stock -= item.quantity;
        await product.save();
        totalAmount += product.price * item.quantity;
        productsPurchased.push(item);
      } else {
        productsNotPurchased.push(item);
      }
    }

    if (productsPurchased.length > 0) {
      const ticket = await TicketModel.create({
        code: uuidv4(),
        amount: totalAmount,
        purchaser: req.user.email,
      });

      cart.products = productsNotPurchased;
      await cart.save();

      await sendMail(
        req.user.email,
        "Ticket de Compra",
        `<h1>Gracias por tu compra</h1><p>Ticket ID: ${ticket.code}</p><p>Total: ${ticket.amount}</p>`
      );

      return res.send({
        status: "success",
        message: "Compra realizada parcialmente",
        ticket,
        productsNotPurchased,
      });
    } else {
      return res.status(400).send({
        status: "error",
        message: "No hay stock suficiente para ningun producto",
        productsNotPurchased,
      });
    }
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

module.exports = { purchaseCart };
