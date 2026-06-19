import Product from '../models/Product.js';

export const addProduct = async (productData) => {
  return Product.create(productData);
};

export const getAllProducts = async () => {
  return Product.find().sort({ createdAt: -1 });
};
