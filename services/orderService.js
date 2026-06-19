import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

export const createOrder = async ({ user, items }) => {
  const existingUser = await User.findById(user);

  if (!existingUser) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  if (!Array.isArray(items) || items.length === 0) {
    const error = new Error('Order must contain at least one item');
    error.statusCode = 400;
    throw error;
  }

  const productIds = items.map((item) => item.product);
  const products = await Product.find({ _id: { $in: productIds } });
  const productMap = new Map(products.map((product) => [product._id.toString(), product]));

  let totalAmount = 0;

  for (const item of items) {
    const product = productMap.get(item.product);

    if (!product) {
      const error = new Error(`Product not found: ${item.product}`);
      error.statusCode = 404;
      throw error;
    }

    if (item.quantity < 1) {
      const error = new Error('Item quantity must be at least 1');
      error.statusCode = 400;
      throw error;
    }

    totalAmount += product.price * item.quantity;
  }

  return Order.create({
    user,
    items,
    totalAmount
  });
};

export const getOrderById = async (orderId) => {
  const order = await Order.findById(orderId)
    .populate('user', 'name email')
    .populate('items.product', 'name price');

  if (!order) {
    const error = new Error('Order not found');
    error.statusCode = 404;
    throw error;
  }

  return order;
};
