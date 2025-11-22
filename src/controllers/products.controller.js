const ProductModel = require("../dao/models/product.model");

const getProducts = async (req, res) => {
  try {
    const products = await ProductModel.find();
    res.send({ status: "success", payload: products });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

const createProduct = async (req, res) => {
  const { title, description, price, code, stock, category, thumbnails } =
    req.body;
  try {
    if (!title || !description || !price || !code || !stock || !category) {
      return res
        .status(400)
        .send({ status: "error", error: "Faltan campos obligatorios" });
    }
    const newProduct = await ProductModel.create({
      title,
      description,
      price,
      code,
      stock,
      category,
      thumbnails,
    });
    res.status(201).send({ status: "success", payload: newProduct });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

const updateProduct = async (req, res) => {
  const { pid } = req.params;
  const updateData = req.body;
  try {
    const updatedProduct = await ProductModel.findByIdAndUpdate(
      pid,
      updateData,
      { new: true }
    );
    if (!updatedProduct)
      return res
        .status(404)
        .send({ status: "error", error: "Producto no encontrado" });
    res.send({ status: "success", payload: updatedProduct });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  const { pid } = req.params;
  try {
    const deletedProduct = await ProductModel.findByIdAndDelete(pid);
    if (!deletedProduct)
      return res
        .status(404)
        .send({ status: "error", error: "Producto no encontrado" });
    res.send({ status: "success", message: "Producto eliminado" });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };
