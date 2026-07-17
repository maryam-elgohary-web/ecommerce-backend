const mongoose = require('mongoose');
const Cart = require('../models/cart');
const Product = require('../models/product');
const { InvalidIdError, NotFoundError } = require('../utils/errors');

const createCart = async (cartData) => {
  const cart = await Cart.create(cartData);
  return cart;
};

const getCartById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new InvalidIdError('Invalid cart ID');
  }
  const cart = await Cart.findById(id).populate('items.product');
  if (!cart) {
    throw new NotFoundError('Cart not found');
  }
  return cart;
};

const addItemToCart = async (cartId, itemData) => {
  if (!mongoose.Types.ObjectId.isValid(cartId)) {
    throw new InvalidIdError('Invalid cart ID');
  }
  
  if (!mongoose.Types.ObjectId.isValid(itemData.product)) {
    throw new InvalidIdError('Invalid product ID');
  }

  const product = await Product.findById(itemData.product);
  if (!product) {
    throw new NotFoundError('Product not found');
  }

  const cart = await Cart.findById(cartId);
  if (!cart) {
    throw new NotFoundError('Cart not found');
  }

  const existingItemIndex = cart.items.findIndex(
    (item) => item.product.toString() === itemData.product
  );

  if (existingItemIndex > -1) {
    cart.items[existingItemIndex].quantity += itemData.quantity;
  } else {
    cart.items.push(itemData);
  }

  await cart.save();
  const updatedCart = await Cart.findById(cartId).populate('items.product');
  return updatedCart;
};

module.exports = {
  createCart,
  getCartById,
  addItemToCart,
};
