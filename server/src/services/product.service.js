const Product = require('../models/product.model');

const createProduct = async (data) => {
  const product = await Product.create(data);
  return product;
};

const getProducts = async (filter = {}, options = {}) => {
  return Product.find(filter)
    .populate('category')
    .populate('subCategory')
    .skip(options.skip || 0)
    .limit(options.limit || 10);
};

const getProductById = async (id) => {
  return Product.findById(id).populate('category').populate('subCategory');
};

const updateProduct = async (id, data) => {
  return Product.findByIdAndUpdate(id, data, { new: true });
};

const deleteProduct = async (id) => {
  return Product.findByIdAndDelete(id);
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};