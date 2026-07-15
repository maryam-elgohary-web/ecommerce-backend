const mongoose = require('mongoose');
const Product = require('../models/product');
const { InvalidIdError, NotFoundError } = require('../utils/errors');

const getAllProducts = async () => {
  const products = await Product.find().sort({ createdAt: -1 });
  return products;
};

const getProductById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new InvalidIdError('Invalid product ID');
  }
  const product = await Product.findById(id);
  if (!product) {
    throw new NotFoundError('Product not found');
  }
  return product;
};

const createProduct = async (productData) => {
  const product = await Product.create(productData);
  return product;
};

const updateProduct = async (id, productData) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new InvalidIdError('Invalid product ID');
  }
  const product = await Product.findByIdAndUpdate(id, productData, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    throw new NotFoundError('Product not found');
  }
  return product;
};

const deleteProduct = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new InvalidIdError('Invalid product ID');
  }
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    throw new NotFoundError('Product not found');
  }
  return product;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
