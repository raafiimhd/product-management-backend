const Category = require('../models/category.model');

const createCategory = async (name, parent = null) => {
  const category = await Category.create({ name, parent });
  return category;
};

const getCategories = async () => {
  return Category.find();
};

module.exports = { createCategory, getCategories };