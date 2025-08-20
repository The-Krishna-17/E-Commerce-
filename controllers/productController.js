import Product from "../models/productModel.js";
import { createProductSchema } from "../models/productModel.js";

// const getProduct = async (req, res) => {
//   const products = await Product.find();
//   res.send(products);
// };

// const getProduct = async (req, res) => {
//   const category = req.query.category;
//   if (category) {
//     const product = await Product.find({ category });
//     return res.send(product);
//   }
//   const products = await Product.find();
//   res.send(products);
// };

const getProduct = async (req, res) => {
  try {
    const filters = {};
    for (let key in req.query) {
      if (req.query[key]) {
        filters[key] = req.query[key];
      }
    }

    const products = await Product.find(filters);
    res.send(products);
  } catch (error) {
    res.status(500).send({ error: "Server error" });
  }
};

const addProduct = async (req, res) => {
  const product = req.body;
  try {
    const parsedProduct = createProductSchema.parse(product);
    const newProduct = await Product.create(parsedProduct);
    res.send({
      message: "Product created!",
      product: newProduct,
    });
  } catch(err) {
    console.log(err);
    res.status(400).json({error: err.errors})
  }
};

const updateProduct = async (req, res) => {
  const id = req.params.id;
  const data = req.body;

  try {
    const updatedProduct = await Product.findByIdAndUpdate(id, data, {
      new: true,
    });

    if (!data) {
      return res.status(404).send({ error: "Product not found!" });
    }

    res.send({
      message: "Product updated!",
      product: data,
    });
  } catch (error) {
    res.status(500).send({ message: "Update failed", error });
  }
};

const deleteProduct = async (req, res) => {
  const id = req.params.id;

  try {
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).send({ message: "Product not found!" });
    }

    res.send({
      message: "Product deleted!",
      product: deletedProduct,
    });
  } catch (error) {
    res.status(500).send({ message: "Delete failed", error });
  }
};

export { getProduct, addProduct, updateProduct, deleteProduct };
