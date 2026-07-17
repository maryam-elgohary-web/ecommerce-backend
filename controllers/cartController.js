const cartService = require('../services/cartService');

const createCart = async (req, res, next) => {
  try {
    const cart = await cartService.createCart(req.body);
    res.status(201).json({ success: true, data: cart });
  } catch (error) {
    next(error);
  }
};

const getCartById = async (req, res, next) => {
  try {
    const cart = await cartService.getCartById(req.params.id);
    res.status(200).json({ success: true, data: cart });
  } catch (error) {
    next(error);
  }
};

const addItemToCart = async (req, res, next) => {
  try {
    const cart = await cartService.addItemToCart(req.params.id, req.body);
    res.status(200).json({ success: true, data: cart });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCart,
  getCartById,
  addItemToCart,
};
