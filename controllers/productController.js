const Product = require('../models/product');

const getProducts = async (req, res, next) => {
  try {
    res.status(200).json({ message: 'Get all products - implementation pending' });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    res.status(200).json({ message: 'Get product by ID - implementation pending' });
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    res.status(201).json({ message: 'Create product - implementation pending' });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    res.status(200).json({ message: 'Update product - implementation pending' });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    res.status(200).json({ message: 'Delete product - implementation pending' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
