const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Helper to calculate total price
const calculateCartTotal = (cartItems) => {
  return cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
};

// @desc    Get logged in user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate(
      'cartItems.product',
      'name price images stock'
    );

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, cartItems: [], totalPrice: 0 });
    }

    res.json({ success: true, data: cart });
  } catch (error) {
    next(error);
  }
};

// @desc    Add item to cart or update item quantity
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res, next) => {
  try {
    const { productId, qty } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      res.status(404);
      return next(new Error('Product not found'));
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({ user: req.user._id, cartItems: [], totalPrice: 0 });
    }

    const existingItemIndex = cart.cartItems.findIndex(
      (item) => item.product.toString() === productId
    );

    const quantityToAdd = Number(qty) || 1;

    if (existingItemIndex > -1) {
      cart.cartItems[existingItemIndex].qty += quantityToAdd;
      cart.cartItems[existingItemIndex].price = product.price;
    } else {
      cart.cartItems.push({
        product: productId,
        qty: quantityToAdd,
        price: product.price,
      });
    }

    cart.totalPrice = calculateCartTotal(cart.cartItems);
    await cart.save();

    const populatedCart = await Cart.findById(cart._id).populate(
      'cartItems.product',
      'name price images stock'
    );

    res.json({ success: true, data: populatedCart });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Private
const removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.params;

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      res.status(404);
      return next(new Error('Cart not found'));
    }

    cart.cartItems = cart.cartItems.filter(
      (item) => item.product.toString() !== productId
    );

    cart.totalPrice = calculateCartTotal(cart.cartItems);
    await cart.save();

    res.json({ success: true, data: cart });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear entire cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.cartItems = [];
      cart.totalPrice = 0;
      await cart.save();
    }
    res.json({ success: true, message: 'Cart cleared successfully', data: cart });
  } catch (error) {
    next(error);
  }
};

// @desc    Sync entire cart from frontend to MongoDB
// @route   POST /api/cart/sync
// @access  Private
const syncCart = async (req, res, next) => {
  try {
    const { cartItems } = req.body;
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, cartItems: [], totalPrice: 0 });
    }

    const formattedItems = [];
    for (const item of cartItems || []) {
      const productId = item.product || item._id;
      const product = await Product.findById(productId);
      if (product) {
        formattedItems.push({
          product: product._id,
          qty: Number(item.quantity || item.qty) || 1,
          price: product.price,
        });
      }
    }

    cart.cartItems = formattedItems;
    cart.totalPrice = calculateCartTotal(cart.cartItems);
    await cart.save();

    const populatedCart = await Cart.findById(cart._id).populate(
      'cartItems.product',
      'name price images stock'
    );

    res.json({ success: true, data: populatedCart });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCart,
  addToCart,
  removeFromCart,
  clearCart,
  syncCart,
};
